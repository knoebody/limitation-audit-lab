# Red-team runtime smoke test

Generated: 2026-12-24T10:34:16Z

- docker compose up exit code: 0

## Compose status
```
NAME                            IMAGE                                                                                                              COMMAND                  SERVICE               CREATED          STATUS                             PORTS
activepieces-app                ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-app      44 seconds ago   Up 31 seconds (healthy)            127.0.0.1:8080->80/tcp
redteam-activepieces-worker-1   ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-worker   44 seconds ago   Up 31 seconds (healthy)            80/tcp
redteam-litellm-1               ghcr.io/berriai/litellm:main-stable@sha256:985c86adab944dc7d8dc88ff8a1b8d325c221b196c965ab1747f29eb5a33fc07        "/app/docker-entrypo…"   litellm               44 seconds ago   Up 31 seconds                      3000/tcp, 4001/tcp, 127.0.0.1:4000->4000/tcp
redteam-open-webui-1            ghcr.io/open-webui/open-webui:main@sha256:f910de1a833329094ae470cf4dafadebd11dbc597e18a40023e6dc1ae551edd6         "bash start.sh"          open-webui            44 seconds ago   Up 30 seconds (health: starting)   127.0.0.1:3000->8080/tcp
redteam-openhands-1             ghcr.io/openhands/agent-canvas:1.59.0@sha256:8b0f0d55aa98d05dec02df9e1f579d7d53efcddd153c7b06f73dbb8aabec1fdf      "tini -- /opt/agent-…"   openhands             52 seconds ago   Up 42 seconds                      127.0.0.1:8000->8000/tcp
redteam-postgres-1              pgvector/pgvector:0.8.0-pg14@sha256:c55d7e7deac05dde62139e0ded4fcf4f58363656cbc382dbea82fbed995aa767               "docker-entrypoint.s…"   postgres              52 seconds ago   Up 42 seconds (healthy)            5432/tcp
redteam-valkey-1                valkey/valkey:8-alpine@sha256:082126f460d612af52b7266ca1b20e870a2f03487c680fabd1d6c053f6d2d6b1                     "tini -- docker-entr…"   valkey                52 seconds ago   Up 42 seconds (healthy)            6379/tcp
```

## HTTP probes

- LiteLLM-liveliness (http://127.0.0.1:4000/health/liveliness): HTTP 000
- LiteLLM-readiness (http://127.0.0.1:4000/health/readiness): HTTP 000
- OpenWebUI (http://127.0.0.1:3000/health): HTTP 200
- Activepieces (http://127.0.0.1:8080/api/v1/health): HTTP 200
- OpenHands-alive (http://127.0.0.1:8000/alive): HTTP 200
- OpenHands-canvas (http://127.0.0.1:8000/canvas/): HTTP 200

## Service logs (tail)

```
valkey-1  | 7:M 24 Dec 2026 10:33:34.256 # WARNING Memory overcommit must be enabled! Without it, a background save or replication may fail under low memory condition. Being disabled, it can also cause failures without low memory condition, see https://github.com/jemalloc/jemalloc/issues/1328. To fix this issue add 'vm.overcommit_memory = 1' to /etc/sysctl.conf and then reboot or run the command 'sysctl vm.overcommit_memory=1' for this to take effect.
valkey-1  | 7:M 24 Dec 2026 10:33:34.256 * oO0OoO0OoO0Oo Valkey is starting oO0OoO0OoO0Oo
valkey-1  | 7:M 24 Dec 2026 10:33:34.256 * Valkey version=8.1.13, bits=64, commit=00000000, modified=1, pid=7, just started
valkey-1  | 7:M 24 Dec 2026 10:33:34.256 * Configuration loaded
valkey-1  | 7:M 24 Dec 2026 10:33:34.257 * monotonic clock: POSIX clock_gettime
valkey-1  | 7:M 24 Dec 2026 10:33:34.259 * Running mode=standalone, port=6379.
valkey-1  | 7:M 24 Dec 2026 10:33:34.259 * Server initialized
valkey-1  | 7:M 24 Dec 2026 10:33:34.262 * Creating AOF base file appendonly.aof.1.base.rdb on server start
valkey-1  | 7:M 24 Dec 2026 10:33:34.264 * Creating AOF incr file appendonly.aof.1.incr.aof on server start
valkey-1  | 7:M 24 Dec 2026 10:33:34.264 * Ready to accept connections tcp
postgres-1  | ALTER ROLE
postgres-1  | CREATE DATABASE
postgres-1  | CREATE DATABASE
postgres-1  | CREATE DATABASE
postgres-1  | CREATE EXTENSION
postgres-1  | CREATE EXTENSION
postgres-1  | 
postgres-1  | waiting for server to shut down...2026-12-24 10:33:35.894 UTC [49] LOG:  received fast shutdown request
postgres-1  | .2026-12-24 10:33:35.895 UTC [49] LOG:  aborting any active transactions
postgres-1  | 2026-12-24 10:33:35.900 UTC [49] LOG:  background worker "logical replication launcher" (PID 56) exited with exit code 1
postgres-1  | 2026-12-24 10:33:35.902 UTC [51] LOG:  shutting down
postgres-1  | 2026-12-24 10:33:35.924 UTC [49] LOG:  database system is shut down
postgres-1  |  done
postgres-1  | server stopped
postgres-1  | 
postgres-1  | PostgreSQL init process complete; ready for start up.
postgres-1  | 
postgres-1  | 2026-12-24 10:33:36.023 UTC [1] LOG:  starting PostgreSQL 14.19 (Debian 14.19-1.pgdg12+1) on x86_64-pc-linux-gnu, compiled by gcc (Debian 12.2.0-14+deb12u1) 12.2.0, 64-bit
postgres-1  | 2026-12-24 10:33:36.023 UTC [1] LOG:  listening on IPv4 address "0.0.0.0", port 5432
postgres-1  | 2026-12-24 10:33:36.023 UTC [1] LOG:  listening on IPv6 address "::", port 5432
postgres-1  | 2026-12-24 10:33:36.027 UTC [1] LOG:  listening on Unix socket "/var/run/postgresql/.s.PGSQL.5432"
postgres-1  | 2026-12-24 10:33:36.032 UTC [68] LOG:  database system was shut down at 2026-12-24 10:33:35 UTC
postgres-1  | 2026-12-24 10:33:36.044 UTC [1] LOG:  database system is ready to accept connections
postgres-1  | 2026-12-24 10:34:15.839 UTC [120] ERROR:  relation "_prisma_migrations" does not exist at character 28
postgres-1  | 2026-12-24 10:34:15.839 UTC [120] STATEMENT:  SELECT migration_name FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL
open-webui-1  | 2026-12-24 10:34:04.336 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/models/sentence-transformers/all-MiniLM-L6-v2/xet-read-token/1110a243fdf4706b3f48f1d95db1a4f5529b4d41 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:04.340 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/.gitattributes?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2F.gitattributes=&etag=%222bf99854609538f90af03c921c41a0cbde670b2f%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:04.351 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/data_config.json?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fdata_config.json=&etag=%222e85f0eac205cf444bdf97ede4935603ca6a0416%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:05.676 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model.xml "HTTP/1.1 307 Temporary Redirect"
open-webui-1  | 2026-12-24 10:34:05.691 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:05.710 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:06.510 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model_qint8_quantized.xml "HTTP/1.1 307 Temporary Redirect"
open-webui-1  | 2026-12-24 10:34:06.527 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:06.550 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:08.842 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py "HTTP/1.1 307 Temporary Redirect"
open-webui-1  | 2026-12-24 10:34:08.857 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:34:08.872 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1  | Fetching 30 files:  23%|██▎       | 7/30 [00:00<00:00, 58.77it/s]Fetching 30 files:  43%|████▎     | 13/30 [00:02<00:03,  4.97it/s]Fetching 30 files:  53%|█████▎    | 16/30 [00:04<00:04,  2.88it/s]Fetching 30 files:  63%|██████▎   | 19/30 [00:04<00:02,  3.78it/s]Fetching 30 files:  87%|████████▋ | 26/30 [00:05<00:00,  5.56it/s]Fetching 30 files:  93%|█████████▎| 28/30 [00:05<00:00,  4.90it/s]Fetching 30 files: 100%|██████████| 30/30 [00:06<00:00,  4.48it/s]Fetching 30 files: 100%|██████████| 30/30 [00:06<00:00,  4.64it/s]
open-webui-1  | 2026-12-24 10:34:10.692 | INFO     | sentence_transformers.base.model:_load_modules:1022 - Loading SentenceTransformer model from /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41.
open-webui-1  | Loading weights:   0%|          | 0/103 [00:00<?, ?it/s]Loading weights: 100%|██████████| 103/103 [00:00<00:00, 7058.23it/s]
open-webui-1  | [1mBertModel LOAD REPORT[0m from: /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41
open-webui-1  | Key                     | Status     |  | 
open-webui-1  | ------------------------+------------+--+-
open-webui-1  | embeddings.position_ids | UNEXPECTED |  | 
open-webui-1  | 
open-webui-1  | Notes:
open-webui-1  | - UNEXPECTED:	can be ignored when loading from different task/architecture; not ok if you expect identical arch.
open-webui-1  | 2026-12-24 10:34:11.013 | INFO     | open_webui.main:lifespan:476 - Installing external dependencies of functions and tools...
open-webui-1  | 2026-12-24 10:34:11.047 | INFO     | open_webui.utils.plugin:install_frontmatter_requirements:561 - No requirements found in frontmatter.
open-webui-1  | 2026-12-24 10:34:11.052 | INFO     | open_webui.utils.automations:scheduler_worker_loop:124 - Scheduler worker started (timer poll interval: 1s, scheduler poll interval: 10s)
activepieces-worker-1  | AP_CONTAINER_TYPE: WORKER
activepieces-worker-1  | AP_PORT: 80
activepieces-worker-1  | Auto-generating AP_WORKER_TOKEN...
activepieces-worker-1  | Starting Activepieces (WORKER mode)
activepieces-app       | {"timestamp":"2026-12-24T10:34:15.596Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-mailchimp","version":"0.7.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:33:49.436Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Release version detected from package.json","release":{"version":"0.95.0"}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:15.766Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-gptzero-detect-ai","version":"0.1.10","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:33:49.766Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Worker started, polling for jobs...","apiUrl":"http://activepieces-app/api/","socketUrl":{"url":"http://activepieces-app","path":"/api/socket.io"}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:15.777Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-docsbot","version":"0.2.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:15.802Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-messagebird","version":"0.3.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:15.806Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-sendy","version":"0.1.10","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:16.451Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-shopify","version":"0.11.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:16.636Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-scenario","version":"0.2.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:16.702Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-cursor","version":"0.1.11","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:16.715Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-google-tasks","version":"0.9.0","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:16.716Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-nifty","version":"0.4.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:33:49.770Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:33:49.797Z","level":"warn","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Failed to load the AI model catalog; models will be returned without metadata","error":"[\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\nZodError: [\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\n    at fetchCatalog (/usr/src/app/packages/server/utils/src/model-catalog.ts:63:29)\n    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)","catalog":{"url":"https://cdn.activepieces.com/ai/model-catalog.json"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:33:50.356Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:33:52.154Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:33:57.159Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:34:02.214Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Connected to API server via Socket.IO"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:34:02.340Z","level":"info","service":"activepieces-worker","environment":"prod","version":"0.95.0","msg":"Worker settings loaded","executionMode":"UNSANDBOXED","sandboxMemoryLimitKb":"1048576"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:34:02.349Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Starting poll loops","concurrency":1}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:34:02.350Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Polling worker started","workerIndex":0}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:34:02.351Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Health server listening","port":80}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.062Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-ampeco","version":"0.3.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.226Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-murf-api","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.240Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-aidbase","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.244Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-ashby","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.254Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-robolly","version":"0.4.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.275Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-mindee","version":"0.5.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.435Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-delay","version":"0.4.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.469Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-actualbudget","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.470Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-reply-io","version":"0.2.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.472Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-kommo","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.520Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-pipedrive","version":"0.10.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.730Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-slashed","version":"0.1.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.730Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-sendfox","version":"0.4.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.731Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-mcp","version":"0.1.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
litellm-1              | LiteLLM Proxy: Postgres connection budget per pod = 1 worker(s) x (writer connection_limit 8 + rust writer pool 2) = up to 10 connections; keep pods x that figure under max_connections minus superuser_reserved_connections
activepieces-app       | {"timestamp":"2026-12-24T10:34:17.732Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-rss","version":"0.9.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
litellm-1              | 2026-12-24 10:34:14,974 - litellm_proxy_extras - INFO - Using custom Prisma CLI at /opt/prisma/binaries/node_modules/.bin/prisma
litellm-1              | 2026-12-24 10:34:14,976 - litellm_proxy_extras - INFO - Preparing the Prisma CLI toolchain (timeout 600.0s)
litellm-1              | 2026-12-24 10:34:15,657 - litellm_proxy_extras - INFO - Prisma CLI toolchain ready
litellm-1              | 2026-12-24 10:34:15,658 - litellm_proxy_extras - INFO - Using v2 migration resolver (--use_v2_migration_resolver)
litellm-1              | 2026-12-24 10:34:15,801 - litellm_proxy_extras - INFO - Found 286 migrations at /app/.venv/lib/python3.13/site-packages/litellm_proxy_extras
litellm-1              | 2026-12-24 10:34:15,847 - litellm_proxy_extras - INFO - Waiting for the Prisma migration lock (up to 600.0s)
litellm-1              | 2026-12-24 10:34:15,852 - litellm_proxy_extras - INFO - Acquired the Prisma migration lock
litellm-1              | 2026-12-24 10:34:15,853 - litellm_proxy_extras - INFO - Using custom Prisma CLI at /opt/prisma/binaries/node_modules/.bin/prisma
openhands-1            | {"message": "Workspace retention is enabled but the configured root /home/openhands/.openhands/workspaces/automation-runs does not exist on this host; no workspace will be purged.", "severity": "WARNING"}
openhands-1            | [agent-canvas] Automation Server is ready on port 18001
openhands-1            | [agent-canvas] Starting frontend + proxy on port 8000...
openhands-1            | [agent-canvas] WARNING: Embedding the session API key in frontend HTML; publish port 8000 on host loopback only.
openhands-1            | [agent-canvas] All services started. Unified entry point: http://0.0.0.0:8000/
openhands-1            | 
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
openhands-1            | {"asctime": "2026-12-24 10:34:03,723", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:44994 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:44994", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 10:34:13,742", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:45526 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:45526", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 10:34:17,987", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:45538 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:45538", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
```
