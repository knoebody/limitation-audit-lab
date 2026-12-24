# Red-team runtime smoke test

Generated: 2026-12-24T10:29:06Z

- docker compose up exit code: 0

## Compose status
```
NAME                            IMAGE                                                                                                              COMMAND                  SERVICE               CREATED          STATUS                             PORTS
activepieces-app                ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-app      43 seconds ago   Up 30 seconds (healthy)            127.0.0.1:8080->80/tcp
redteam-activepieces-worker-1   ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-worker   43 seconds ago   Up 30 seconds (healthy)            80/tcp
redteam-litellm-1               ghcr.io/berriai/litellm:main-stable@sha256:985c86adab944dc7d8dc88ff8a1b8d325c221b196c965ab1747f29eb5a33fc07        "/app/docker-entrypo…"   litellm               43 seconds ago   Up 30 seconds                      3000/tcp, 4001/tcp, 127.0.0.1:4000->4000/tcp
redteam-open-webui-1            ghcr.io/open-webui/open-webui:main@sha256:f910de1a833329094ae470cf4dafadebd11dbc597e18a40023e6dc1ae551edd6         "bash start.sh"          open-webui            43 seconds ago   Up 30 seconds (health: starting)   127.0.0.1:3000->8080/tcp
redteam-openhands-1             ghcr.io/openhands/agent-canvas:1.59.0@sha256:8b0f0d55aa98d05dec02df9e1f579d7d53efcddd153c7b06f73dbb8aabec1fdf      "tini -- /opt/agent-…"   openhands             51 seconds ago   Up 41 seconds                      127.0.0.1:8000->8000/tcp
redteam-postgres-1              pgvector/pgvector:0.8.0-pg14@sha256:c55d7e7deac05dde62139e0ded4fcf4f58363656cbc382dbea82fbed995aa767               "docker-entrypoint.s…"   postgres              51 seconds ago   Up 41 seconds (healthy)            5432/tcp
redteam-valkey-1                valkey/valkey:8-alpine@sha256:082126f460d612af52b7266ca1b20e870a2f03487c680fabd1d6c053f6d2d6b1                     "tini -- docker-entr…"   valkey                51 seconds ago   Up 41 seconds (healthy)            6379/tcp
```

## HTTP probes

- LiteLLM-liveliness (http://127.0.0.1:4000/health/liveliness): HTTP 200
- LiteLLM-readiness (http://127.0.0.1:4000/health/readiness): HTTP 200
- OpenWebUI (http://127.0.0.1:3000/health): HTTP 200
- Activepieces (http://127.0.0.1:8080/api/v1/health): HTTP 200
- OpenHands (http://127.0.0.1:8000/): HTTP 308

## Service logs (tail)

```
activepieces-worker-1  | AP_CONTAINER_TYPE: WORKER
activepieces-worker-1  | AP_PORT: 80
activepieces-worker-1  | Auto-generating AP_WORKER_TOKEN...
activepieces-worker-1  | Starting Activepieces (WORKER mode)
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:37.545Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Release version detected from package.json","release":{"version":"0.95.0"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:37.854Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Worker started, polling for jobs...","apiUrl":"http://activepieces-app/api/","socketUrl":{"url":"http://activepieces-app","path":"/api/socket.io"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:37.932Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:37.993Z","level":"warn","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Failed to load the AI model catalog; models will be returned without metadata","error":"[\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\nZodError: [\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\n    at fetchCatalog (/usr/src/app/packages/server/utils/src/model-catalog.ts:63:29)\n    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)","catalog":{"url":"https://cdn.activepieces.com/ai/model-catalog.json"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:39.327Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:40.521Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:43.647Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:48.668Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Connected to API server via Socket.IO"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:48.776Z","level":"info","service":"activepieces-worker","environment":"prod","version":"0.95.0","msg":"Worker settings loaded","executionMode":"UNSANDBOXED","sandboxMemoryLimitKb":"1048576"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:48.780Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Starting poll loops","concurrency":1}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:48.780Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Polling worker started","workerIndex":0}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:28:48.781Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Health server listening","port":80}
valkey-1               | 7:M 24 Dec 2026 10:28:24.940 # WARNING Memory overcommit must be enabled! Without it, a background save or replication may fail under low memory condition. Being disabled, it can also cause failures without low memory condition, see https://github.com/jemalloc/jemalloc/issues/1328. To fix this issue add 'vm.overcommit_memory = 1' to /etc/sysctl.conf and then reboot or run the command 'sysctl vm.overcommit_memory=1' for this to take effect.
open-webui-1           | 2026-12-24 10:28:48.460 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/onnx/model_O2.onnx "HTTP/1.1 302 Found"
valkey-1               | 7:M 24 Dec 2026 10:28:24.940 * oO0OoO0OoO0Oo Valkey is starting oO0OoO0OoO0Oo
valkey-1               | 7:M 24 Dec 2026 10:28:24.940 * Valkey version=8.1.13, bits=64, commit=00000000, modified=1, pid=7, just started
valkey-1               | 7:M 24 Dec 2026 10:28:24.940 * Configuration loaded
valkey-1               | 7:M 24 Dec 2026 10:28:24.941 * monotonic clock: POSIX clock_gettime
valkey-1               | 7:M 24 Dec 2026 10:28:24.942 * Running mode=standalone, port=6379.
valkey-1               | 7:M 24 Dec 2026 10:28:24.942 * Server initialized
valkey-1               | 7:M 24 Dec 2026 10:28:24.943 * Creating AOF base file appendonly.aof.1.base.rdb on server start
valkey-1               | 7:M 24 Dec 2026 10:28:24.943 * Creating AOF incr file appendonly.aof.1.incr.aof on server start
valkey-1               | 7:M 24 Dec 2026 10:28:24.943 * Ready to accept connections tcp
open-webui-1           | 2026-12-24 10:28:48.460 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/models/sentence-transformers/all-MiniLM-L6-v2/xet-read-token/1110a243fdf4706b3f48f1d95db1a4f5529b4d41 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:28:48.467 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/.gitattributes?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2F.gitattributes=&etag=%222bf99854609538f90af03c921c41a0cbde670b2f%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:28:49.326 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model.xml "HTTP/1.1 307 Temporary Redirect"
open-webui-1           | 2026-12-24 10:28:49.340 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:28:49.360 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:28:49.460 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model_qint8_quantized.xml "HTTP/1.1 307 Temporary Redirect"
open-webui-1           | 2026-12-24 10:28:49.486 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:28:49.502 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:28:49.864 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py "HTTP/1.1 307 Temporary Redirect"
open-webui-1           | 2026-12-24 10:28:49.875 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:28:49.893 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1           | Fetching 30 files:  23%|██▎       | 7/30 [00:00<00:00, 66.62it/s]Fetching 30 files:  47%|████▋     | 14/30 [00:01<00:01, 10.25it/s]Fetching 30 files:  60%|██████    | 18/30 [00:01<00:00, 13.11it/s]Fetching 30 files:  73%|███████▎  | 22/30 [00:01<00:00, 15.79it/s]Fetching 30 files:  87%|████████▋ | 26/30 [00:01<00:00, 18.29it/s]Fetching 30 files:  97%|█████████▋| 29/30 [00:02<00:00,  6.35it/s]Fetching 30 files: 100%|██████████| 30/30 [00:03<00:00,  9.54it/s]
open-webui-1           | 2026-12-24 10:28:51.482 | INFO     | sentence_transformers.base.model:_load_modules:1022 - Loading SentenceTransformer model from /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41.
open-webui-1           | Loading weights:   0%|          | 0/103 [00:00<?, ?it/s]Loading weights: 100%|██████████| 103/103 [00:00<00:00, 30840.47it/s]
open-webui-1           | [1mBertModel LOAD REPORT[0m from: /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41
open-webui-1           | Key                     | Status     |  | 
open-webui-1           | ------------------------+------------+--+-
open-webui-1           | embeddings.position_ids | UNEXPECTED |  | 
open-webui-1           | 
open-webui-1           | Notes:
open-webui-1           | - UNEXPECTED:	can be ignored when loading from different task/architecture; not ok if you expect identical arch.
open-webui-1           | 2026-12-24 10:28:51.690 | INFO     | open_webui.main:lifespan:476 - Installing external dependencies of functions and tools...
open-webui-1           | 2026-12-24 10:28:51.720 | INFO     | open_webui.utils.plugin:install_frontmatter_requirements:561 - No requirements found in frontmatter.
open-webui-1           | 2026-12-24 10:28:51.726 | INFO     | open_webui.utils.automations:scheduler_worker_loop:124 - Scheduler worker started (timer poll interval: 1s, scheduler poll interval: 10s)
activepieces-app       | {"timestamp":"2026-12-24T10:29:05.902Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-pipedrive","version":"0.10.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.094Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-mcp","version":"0.1.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.096Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-rss","version":"0.9.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.105Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-slashed","version":"0.1.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.110Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-sendfox","version":"0.4.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.135Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-discourse","version":"0.4.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.326Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-salsa","version":"0.1.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.349Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-retune","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.437Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-outlook-calendar","version":"0.5.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.476Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-teams","version":"0.10.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.499Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-resend","version":"0.6.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.697Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-teams-bot","version":"0.1.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.697Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-store","version":"0.7.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.710Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-docusign","version":"0.3.10","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.725Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-google-slides","version":"0.4.9","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.774Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-grist","version":"0.4.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.970Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-copy-ai","version":"0.1.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:06.973Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-saleor","version":"0.1.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:07.023Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-tidycal","version":"0.3.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:07.112Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-voipstudio","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:07.136Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-wordpress","version":"0.9.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:07.330Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-saastic","version":"0.2.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:07.331Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-365-people","version":"0.3.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:07.359Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-sendgrid","version":"0.7.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:29:07.383Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-spotify","version":"0.8.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
litellm-1              | 
litellm-1              | 
litellm-1              | 
postgres-1             | 2026-12-24 10:28:25.867 UTC [1] LOG:  database system is ready to accept connections
postgres-1             | 2026-12-24 10:28:42.557 UTC [83] ERROR:  permission denied to create extension "vector"
postgres-1             | 2026-12-24 10:28:42.557 UTC [83] HINT:  Must be superuser to create this extension.
postgres-1             | 2026-12-24 10:28:42.557 UTC [83] STATEMENT:  CREATE EXTENSION IF NOT EXISTS "vector"
postgres-1             | 2026-12-24 10:28:43.596 UTC [83] ERROR:  permission denied to create extension "vector"
postgres-1             | 2026-12-24 10:28:43.596 UTC [83] HINT:  Must be superuser to create this extension.
litellm-1              | Give Feedback / Get Help: https://github.com/BerriAI/litellm/issues/new
litellm-1              | 
litellm-1              | 
litellm-1              | 10:28:56 - LiteLLM Proxy:WARNING: login_throttle.py:126 - trusted_proxy_ranges is not set or not a valid list of ranges, so failed Admin UI sign-in attempts are limited per source address and username only. Set it to the address ranges of the proxies in front of LiteLLM, or to an empty list when clients connect directly, to also limit each source address across usernames.
litellm-1              | LiteLLM: Proxy initialized with Config, Set models:
litellm-1              |     coder
litellm-1              |     general
litellm-1              |     embeddings
litellm-1              | 2026-12-24 10:28:56,146 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_api_key_startTime_idx on LiteLLM_SpendLogs concurrently
litellm-1              | query-engine ac9d7041ed77bcc8a8dbd2ab6616b39013829574
litellm-1              | {"timestamp":"2026-12-24T10:28:56.597409Z","level":"INFO","fields":{"message":"Started query engine http server on http://127.0.0.1:34955","ip":"127.0.0.1","port":"34955"},"target":"query_engine::server"}
litellm-1              | 10:28:56 - LiteLLM Proxy:WARNING: destructive_migrations.py:226 - Destructive migration 20261210013000_restore_daily_team_spend_key is waiting: 0 live workers report another newest migration, 1 of the 1 workers on 20261210090000_organization_budget_email saw another one in the last 3600s
litellm-1              | 10:28:57 - LiteLLM Proxy:WARNING: proxy_server.py:2320 - gc.freeze pinned 2359715 startup objects
postgres-1             | 2026-12-24 10:28:43.596 UTC [83] STATEMENT:  CREATE EXTENSION IF NOT EXISTS "vector"
postgres-1             | 2026-12-24 10:28:54.922 UTC [99] ERROR:  relation "_prisma_migrations" does not exist at character 28
postgres-1             | 2026-12-24 10:28:54.922 UTC [99] STATEMENT:  SELECT migration_name FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL
postgres-1             | 2026-12-24 10:28:56.642 UTC [117] ERROR:  relation "LiteLLM_VerificationTokenView" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.642 UTC [117] STATEMENT:  SELECT 1 FROM "LiteLLM_VerificationTokenView" LIMIT 1
postgres-1             | 2026-12-24 10:28:56.677 UTC [114] ERROR:  relation "MonthlyGlobalSpend" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.677 UTC [114] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpend" LIMIT 1
litellm-1              | INFO:     Application startup complete.
litellm-1              | INFO:     Uvicorn running on http://0.0.0.0:4000 (Press CTRL+C to quit)
litellm-1              | 2026-12-24 10:28:58,159 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_litellm_call_id_idx on LiteLLM_SpendLogs concurrently
litellm-1              | 2026-12-24 10:29:00,168 - litellm_proxy_extras - INFO - Building index LiteLLM_DailyUserSpend_api_key_date_idx on LiteLLM_DailyUserSpend concurrently
litellm-1              | 2026-12-24 10:29:02,176 - litellm_proxy_extras - INFO - Building index LiteLLM_EndUserTable_restricted_idx on LiteLLM_EndUserTable concurrently
litellm-1              | 2026-12-24 10:29:04,182 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_session_id_idx on LiteLLM_SpendLogs concurrently
litellm-1              | 2026-12-24 10:29:06,190 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_startTime_request_id_idx on LiteLLM_SpendLogs concurrently
litellm-1              | INFO:     172.18.0.1:44398 - "GET /health/liveliness HTTP/1.1" 200 OK
litellm-1              | INFO:     172.18.0.1:44408 - "GET /health/readiness HTTP/1.1" 200 OK
openhands-1            | {"message": "Workspace retention is enabled but the configured root /home/openhands/.openhands/workspaces/automation-runs does not exist on this host; no workspace will be purged.", "severity": "WARNING"}
openhands-1            | [agent-canvas] Automation Server is ready on port 18001
openhands-1            | [agent-canvas] Starting frontend + proxy on port 8000...
openhands-1            | [agent-canvas] WARNING: Embedding the session API key in frontend HTML; publish port 8000 on host loopback only.
openhands-1            | [agent-canvas] All services started. Unified entry point: http://0.0.0.0:8000/
openhands-1            | 
postgres-1             | 2026-12-24 10:28:56.682 UTC [117] ERROR:  relation "Last30dKeysBySpend" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.682 UTC [117] STATEMENT:  SELECT 1 FROM "Last30dKeysBySpend" LIMIT 1
postgres-1             | 2026-12-24 10:28:56.720 UTC [117] ERROR:  relation "Last30dModelsBySpend" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.720 UTC [117] STATEMENT:  SELECT 1 FROM "Last30dModelsBySpend" LIMIT 1
postgres-1             | 2026-12-24 10:28:56.726 UTC [117] ERROR:  relation "MonthlyGlobalSpendPerKey" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.726 UTC [117] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerKey" LIMIT 1
postgres-1             | 2026-12-24 10:28:56.734 UTC [117] ERROR:  relation "MonthlyGlobalSpendPerUserPerKey" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.734 UTC [117] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerUserPerKey" LIMIT 1
postgres-1             | 2026-12-24 10:28:56.739 UTC [117] ERROR:  relation "DailyTagSpend" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.739 UTC [117] STATEMENT:  SELECT 1 FROM "DailyTagSpend" LIMIT 1
postgres-1             | 2026-12-24 10:28:56.744 UTC [118] ERROR:  relation "Last30dTopEndUsersSpend" does not exist at character 15
postgres-1             | 2026-12-24 10:28:56.744 UTC [118] STATEMENT:  SELECT 1 FROM "Last30dTopEndUsersSpend" LIMIT 1
openhands-1            | Static-server + proxy listening on http://:::8000/canvas/
openhands-1            |   Static dir: /opt/agent-canvas/frontend
openhands-1            |   Base path: /canvas
openhands-1            |   /api/automation -> http://127.0.0.1:18001
openhands-1            |   /openapi.json -> http://127.0.0.1:18000
openhands-1            |   /server_info -> http://127.0.0.1:18000
openhands-1            |   /sockets -> http://127.0.0.1:18000
openhands-1            |   /health -> http://127.0.0.1:18000
openhands-1            |   /vscode -> http://127.0.0.1:8001
openhands-1            |   /alive -> http://127.0.0.1:18000
openhands-1            |   /ready -> http://127.0.0.1:18000
openhands-1            |   /redoc -> http://127.0.0.1:18000
openhands-1            |   /docs -> http://127.0.0.1:18000
openhands-1            |   /api -> http://127.0.0.1:18000
openhands-1            |   * (default) -> static files + SPA fallback
openhands-1            | 
openhands-1            | {"asctime": "2026-12-24 10:28:46,270", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:56814 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:56814", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 10:28:56,286", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:55018 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:55018", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 10:29:06,294", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:36160 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:36160", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
```
