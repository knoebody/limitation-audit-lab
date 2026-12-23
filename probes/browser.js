// Paste this code into a FreeMilk browse eval step on https://example.com.
// The eval runner wraps it in an async function, so the final `return out;` is the result.
// No project files, credentials, or private network are used.

const out = {
  utc: new Date().toISOString(),
  ua: navigator.userAgent,
  viewport: { w: innerWidth, h: innerHeight, dpr: devicePixelRatio },
  secure: isSecureContext,
  crossOriginIsolated: crossOriginIsolated,
  api: {
    localStorage: typeof localStorage,
    indexedDB: typeof indexedDB,
    worker: typeof Worker,
    wasm: typeof WebAssembly,
    offscreen: typeof OffscreenCanvas,
    webgl2: !!document.createElement('canvas').getContext('webgl2'),
    clipboard: typeof navigator.clipboard,
    storageEstimate: typeof navigator.storage?.estimate
  }
};

out.localStorage = (() => {
  try {
    const k = 'limitation_audit_marker';
    localStorage.setItem(k, 'persist-probe-1');
    const v = localStorage.getItem(k);
    return { ok: v === 'persist-probe-1', bytes: v ? v.length : 0 };
  } catch (e) { return { ok: false, error: String(e) }; }
})();

out.wasm = (() => {
  try {
    return {
      ok: WebAssembly.validate(new Uint8Array([0, 97, 115, 109, 1, 0, 0, 0])),
      instances: WebAssembly.Module ? 'constructor present' : 'missing'
    };
  } catch (e) { return { ok: false, error: String(e) }; }
})();

out.worker = await (async () => {
  try {
    const src = 'onmessage=e=>postMessage(e.data*2)';
    const url = URL.createObjectURL(new Blob([src], { type: 'text/javascript' }));
    const w = new Worker(url);
    const result = await new Promise((resolve, reject) => {
      const timer = setTimeout(() => reject(new Error('timeout')), 1500);
      w.onmessage = e => { clearTimeout(timer); resolve(e.data); };
      w.onerror = e => { clearTimeout(timer); reject(new Error(e.message || 'worker error')); };
      w.postMessage(21);
    });
    w.terminate();
    URL.revokeObjectURL(url);
    return { ok: result === 42, result };
  } catch (e) { return { ok: false, error: String(e) }; }
})();

out.sameOriginFetch = await (async () => {
  try {
    const t0 = performance.now();
    const r = await fetch('/', { cache: 'no-store' });
    const txt = await r.text();
    return { ok: r.ok, status: r.status, bytes: new Blob([txt]).size, ms: +(performance.now() - t0).toFixed(1) };
  } catch (e) { return { ok: false, error: String(e) }; }
})();

out.dataUrlFetch = await (async () => {
  try {
    const payload = 'a'.repeat(4096);
    const r = await fetch('data:text/plain;charset=utf-8,' + encodeURIComponent(payload));
    const txt = await r.text();
    return { ok: txt.length === payload.length, bytes: txt.length };
  } catch (e) { return { ok: false, error: String(e) }; }
})();

out.idb = await (async () => {
  try {
    const db = await new Promise((resolve, reject) => {
      const req = indexedDB.open('limitation-audit', 1);
      req.onupgradeneeded = () => { try { req.result.createObjectStore('kv'); } catch (e) {} };
      req.onsuccess = () => resolve(req.result);
      req.onerror = () => reject(req.error || new Error('open failed'));
      setTimeout(() => reject(new Error('timeout')), 1500);
    });
    const ok = await new Promise((resolve, reject) => {
      const tx = db.transaction('kv', 'readwrite');
      tx.objectStore('kv').put('v', 'k');
      tx.oncomplete = () => resolve(true);
      tx.onerror = () => reject(tx.error || new Error('tx failed'));
      setTimeout(() => reject(new Error('timeout')), 1500);
    });
    db.close();
    return { ok };
  } catch (e) { return { ok: false, error: String(e) }; }
})();

out.storageEstimate = await (async () => {
  try {
    if (!navigator.storage?.estimate) return { ok: false, error: 'unavailable' };
    const e = await navigator.storage.estimate();
    return { ok: true, quota: e.quota ?? null, usage: e.usage ?? null };
  } catch (e) { return { ok: false, error: String(e) }; }
})();

out.compute = [];
for (let j = 0; j < 3; j++) {
  const t0 = performance.now();
  let s = 0;
  for (let i = 0; i < 1000000; i++) s = (s + i) % 1000003;
  out.compute.push({ ms: +(performance.now() - t0).toFixed(1), checksum: s });
}

return out;
