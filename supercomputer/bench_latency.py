#!/usr/bin/env python3
"""Measure local token latency through an OpenAI-compatible endpoint.

Reports time-to-first-token (TTFT) and inter-token latency for streamed chat completions.
Usage:
  python3 bench_latency.py --model coder --prompt "Write a binary search in Python." --runs 10 --max-tokens 128
  python3 bench_latency.py --url http://127.0.0.1:4000/v1/chat/completions --model general --runs 5

Environment:
  LITELLM_MASTER_KEY or LLAMA_API_KEY supplies the bearer token if --api-key is omitted.
"""
import argparse
import json
import os
import statistics
import sys
import time
import urllib.error
import urllib.request


def percentile(values, p):
    if not values:
        return 0.0
    ordered = sorted(values)
    index = min(len(ordered) - 1, max(0, int(round((p / 100.0) * (len(ordered) - 1)))))
    return ordered[index]


def one_run(url, model, prompt, max_tokens, api_key, timeout):
    payload = {
        "model": model,
        "messages": [{"role": "user", "content": prompt}],
        "stream": True,
        "max_tokens": max_tokens,
        "temperature": 0.2,
    }
    data = json.dumps(payload).encode("utf-8")
    headers = {"Content-Type": "application/json", "Accept": "text/event-stream"}
    if api_key:
        headers["Authorization"] = "Bearer " + api_key
    request = urllib.request.Request(url, data=data, headers=headers, method="POST")
    start = time.perf_counter()
    first = None
    last = None
    chunks = 0
    tokens = None
    error = None
    try:
        with urllib.request.urlopen(request, timeout=timeout) as response:
            for raw in response:
                line = raw.decode("utf-8", "replace").strip()
                if not line:
                    continue
                if line.startswith("data:"):
                    line = line[5:].strip()
                if line == "[DONE]":
                    break
                try:
                    event = json.loads(line)
                except json.JSONDecodeError:
                    continue
                usage = event.get("usage")
                if isinstance(usage, dict) and usage.get("completion_tokens") is not None:
                    tokens = usage.get("completion_tokens")
                timings = event.get("timings")
                if isinstance(timings, dict) and timings.get("predicted_n") is not None:
                    tokens = timings.get("predicted_n")
                choices = event.get("choices") or []
                if choices:
                    delta = choices[0].get("delta") or {}
                    content = delta.get("content")
                    if content:
                        now = time.perf_counter()
                        if first is None:
                            first = now
                        last = now
                        chunks += 1
    except (urllib.error.URLError, TimeoutError, OSError) as exc:
        error = str(exc)
    end = time.perf_counter()
    if error:
        return {"ok": False, "error": error}
    if first is None:
        return {"ok": False, "error": "no streamed content received"}
    count = tokens if tokens else chunks
    ttft_ms = (first - start) * 1000.0
    total_ms = (end - start) * 1000.0
    decode_s = max(1e-6, (last or end) - first)
    itl_ms = (decode_s * 1000.0 / max(1, count - 1)) if count > 1 else 0.0
    return {
        "ok": True,
        "ttft_ms": ttft_ms,
        "total_ms": total_ms,
        "tokens": count,
        "itl_ms": itl_ms,
        "tps": (count / decode_s) if decode_s > 0 else 0.0,
    }


def main():
    parser = argparse.ArgumentParser(description="Measure TTFT and inter-token latency for a local model endpoint.")
    parser.add_argument("--url", default="http://127.0.0.1:4000/v1/chat/completions")
    parser.add_argument("--model", default="coder")
    parser.add_argument("--prompt", default="Explain why localhost inference has lower latency than a cloud API in one short paragraph.")
    parser.add_argument("--runs", type=int, default=5)
    parser.add_argument("--warmup", type=int, default=1)
    parser.add_argument("--max-tokens", type=int, default=128)
    parser.add_argument("--timeout", type=float, default=120.0)
    parser.add_argument("--api-key", default=os.environ.get("LITELLM_MASTER_KEY") or os.environ.get("LLAMA_API_KEY") or "")
    args = parser.parse_args()

    for i in range(args.warmup):
        warm = one_run(args.url, args.model, args.prompt, 16, args.api_key, args.timeout)
        if not warm["ok"]:
            print("warmup failed:", warm["error"], file=sys.stderr)
            return 2
    results = []
    for i in range(args.runs):
        result = one_run(args.url, args.model, args.prompt, args.max_tokens, args.api_key, args.timeout)
        if not result["ok"]:
            print("run %d failed: %s" % (i + 1, result["error"]), file=sys.stderr)
            continue
        results.append(result)
        print("run %d: ttft %.1f ms, total %.1f ms, %d tokens, itl %.1f ms, %.1f tok/s" % (
            i + 1, result["ttft_ms"], result["total_ms"], result["tokens"], result["itl_ms"], result["tps"]))
    if not results:
        print("no successful runs")
        return 1
    ttfts = [r["ttft_ms"] for r in results]
    itls = [r["itl_ms"] for r in results]
    tpss = [r["tps"] for r in results]
    print("\nsummary (%d runs, model=%s):" % (len(results), args.model))
    print("  TTFT  median %.1f ms, p95 %.1f ms, min %.1f ms" % (
        statistics.median(ttfts), percentile(ttfts, 95), min(ttfts)))
    print("  ITL   median %.1f ms, p95 %.1f ms, min %.1f ms" % (
        statistics.median(itls), percentile(itls, 95), min(itls)))
    print("  speed median %.1f tok/s, p95 %.1f tok/s (higher is better)" % (
        statistics.median(tpss), percentile(tpss, 95)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
