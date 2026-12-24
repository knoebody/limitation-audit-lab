# Red-team runtime smoke test

Generated: 2026-12-24T10:23:12Z

- docker compose up exit code: 0

## Compose status
```
NAME                            IMAGE                                      COMMAND                  SERVICE               CREATED          STATUS                             PORTS
activepieces-app                ghcr.io/activepieces/activepieces:0.95.0   "tini -- ./docker-en…"   activepieces-app      43 seconds ago   Up 30 seconds (healthy)            127.0.0.1:8080->80/tcp
redteam-activepieces-worker-1   ghcr.io/activepieces/activepieces:0.95.0   "tini -- ./docker-en…"   activepieces-worker   43 seconds ago   Up 30 seconds (healthy)            80/tcp
redteam-litellm-1               ghcr.io/berriai/litellm:main-stable        "/app/docker-entrypo…"   litellm               43 seconds ago   Up 30 seconds                      3000/tcp, 4001/tcp, 127.0.0.1:4000->4000/tcp
redteam-open-webui-1            ghcr.io/open-webui/open-webui:main         "bash start.sh"          open-webui            43 seconds ago   Up 30 seconds (health: starting)   127.0.0.1:3000->8080/tcp
redteam-openhands-1             ghcr.io/openhands/agent-canvas:1.59.0      "tini -- /opt/agent-…"   openhands             51 seconds ago   Restarting (1) 13 seconds ago      
redteam-postgres-1              pgvector/pgvector:0.8.0-pg14               "docker-entrypoint.s…"   postgres              51 seconds ago   Up 41 seconds (healthy)            5432/tcp
redteam-valkey-1                valkey/valkey:8-alpine                     "tini -- docker-entr…"   valkey                51 seconds ago   Up 41 seconds (healthy)            6379/tcp
```

## HTTP probes

- LiteLLM-liveliness (http://127.0.0.1:4000/health/liveliness): HTTP 200
- LiteLLM-readiness (http://127.0.0.1:4000/health/readiness): HTTP 200
- OpenWebUI (http://127.0.0.1:3000/health): HTTP 200
- Activepieces (http://127.0.0.1:8080/api/v1/health): HTTP 200
- OpenHands (http://127.0.0.1:8000/): HTTP 000

## Service logs (tail)

```
open-webui-1  | 2026-12-24 10:22:57.850 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/.gitattributes?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2F.gitattributes=&etag=%222bf99854609538f90af03c921c41a0cbde670b2f%22 "HTTP/1.1 200 OK"
postgres-1    | 2026-12-24 10:22:33.789 UTC [1] LOG:  database system is ready to accept connections
valkey-1      | 8:M 24 Dec 2026 10:22:31.354 # WARNING Memory overcommit must be enabled! Without it, a background save or replication may fail under low memory condition. Being disabled, it can also cause failures without low memory condition, see https://github.com/jemalloc/jemalloc/issues/1328. To fix this issue add 'vm.overcommit_memory = 1' to /etc/sysctl.conf and then reboot or run the command 'sysctl vm.overcommit_memory=1' for this to take effect.
open-webui-1  | 2026-12-24 10:22:57.863 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/models/sentence-transformers/all-MiniLM-L6-v2/xet-read-token/1110a243fdf4706b3f48f1d95db1a4f5529b4d41 "HTTP/1.1 200 OK"
valkey-1      | 8:M 24 Dec 2026 10:22:31.355 * oO0OoO0OoO0Oo Valkey is starting oO0OoO0OoO0Oo
open-webui-1  | 2026-12-24 10:22:57.869 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/.gitattributes?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2F.gitattributes=&etag=%222bf99854609538f90af03c921c41a0cbde670b2f%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:23:01.003 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model.xml "HTTP/1.1 307 Temporary Redirect"
valkey-1      | 8:M 24 Dec 2026 10:22:31.355 * Valkey version=8.1.13, bits=64, commit=00000000, modified=1, pid=8, just started
valkey-1      | 8:M 24 Dec 2026 10:22:31.355 * Configuration loaded
valkey-1      | 8:M 24 Dec 2026 10:22:31.355 * monotonic clock: POSIX clock_gettime
valkey-1      | 8:M 24 Dec 2026 10:22:31.357 * Running mode=standalone, port=6379.
valkey-1      | 8:M 24 Dec 2026 10:22:31.358 * Server initialized
valkey-1      | 8:M 24 Dec 2026 10:22:31.359 * Creating AOF base file appendonly.aof.1.base.rdb on server start
valkey-1      | 8:M 24 Dec 2026 10:22:31.360 * Creating AOF incr file appendonly.aof.1.incr.aof on server start
valkey-1      | 8:M 24 Dec 2026 10:22:31.360 * Ready to accept connections tcp
openhands-1   | [agent-canvas] ERROR: On SELinux hosts, check bind-mount labels (Docker :z or :Z).
openhands-1   | [agent-canvas] ERROR: Workspace directory is not writable: /projects
openhands-1   | [agent-canvas] ERROR: Underlying error: mktemp: failed to create file via template ‘/projects/.agent-canvas-probe.XXXXXXXX’: Permission denied
openhands-1   | [agent-canvas] ERROR: Grant uid 10001 access to the affected host path using ownership or ACLs.
open-webui-1  | 2026-12-24 10:23:01.024 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:23:01.025 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model_qint8_quantized.xml "HTTP/1.1 307 Temporary Redirect"
open-webui-1  | 2026-12-24 10:23:01.044 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:23:01.046 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:23:01.070 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:23:01.685 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py "HTTP/1.1 307 Temporary Redirect"
open-webui-1  | 2026-12-24 10:23:01.703 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1  | 2026-12-24 10:23:01.721 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1  | Fetching 30 files:  27%|██▋       | 8/30 [00:00<00:00, 60.62it/s]Fetching 30 files:  50%|█████     | 15/30 [00:03<00:03,  3.83it/s]Fetching 30 files:  60%|██████    | 18/30 [00:03<00:02,  4.43it/s]Fetching 30 files:  67%|██████▋   | 20/30 [00:03<00:02,  5.00it/s]Fetching 30 files:  80%|████████  | 24/30 [00:03<00:00,  7.21it/s]Fetching 30 files:  90%|█████████ | 27/30 [00:04<00:00,  6.21it/s]Fetching 30 files:  97%|█████████▋| 29/30 [00:05<00:00,  3.79it/s]Fetching 30 files: 100%|██████████| 30/30 [00:05<00:00,  5.02it/s]
open-webui-1  | 2026-12-24 10:23:03.717 | INFO     | sentence_transformers.base.model:_load_modules:1022 - Loading SentenceTransformer model from /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41.
open-webui-1  | Loading weights:   0%|          | 0/103 [00:00<?, ?it/s]Loading weights: 100%|██████████| 103/103 [00:00<00:00, 8873.10it/s]
open-webui-1  | [1mBertModel LOAD REPORT[0m from: /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41
open-webui-1  | Key                     | Status     |  | 
open-webui-1  | ------------------------+------------+--+-
open-webui-1  | embeddings.position_ids | UNEXPECTED |  | 
open-webui-1  | 
open-webui-1  | Notes:
open-webui-1  | - UNEXPECTED:	can be ignored when loading from different task/architecture; not ok if you expect identical arch.
open-webui-1  | 2026-12-24 10:23:04.173 | INFO     | open_webui.main:lifespan:476 - Installing external dependencies of functions and tools...
open-webui-1  | 2026-12-24 10:23:04.303 | INFO     | open_webui.utils.plugin:install_frontmatter_requirements:561 - No requirements found in frontmatter.
open-webui-1  | 2026-12-24 10:23:04.311 | INFO     | open_webui.utils.automations:scheduler_worker_loop:124 - Scheduler worker started (timer poll interval: 1s, scheduler poll interval: 10s)
openhands-1   | [agent-canvas] ERROR: Existing project files also need read/write access.
openhands-1   | [agent-canvas] ERROR: Use the actual host bind-mount path corresponding to /projects.
openhands-1   | [agent-canvas] ERROR: On SELinux hosts, check bind-mount labels (Docker :z or :Z).
openhands-1   | [agent-canvas] ERROR: Workspace directory is not writable: /projects
openhands-1   | [agent-canvas] ERROR: Underlying error: mktemp: failed to create file via template ‘/projects/.agent-canvas-probe.XXXXXXXX’: Permission denied
openhands-1   | [agent-canvas] ERROR: Grant uid 10001 access to the affected host path using ownership or ACLs.
openhands-1   | [agent-canvas] ERROR: Existing project files also need read/write access.
openhands-1   | [agent-canvas] ERROR: Use the actual host bind-mount path corresponding to /projects.
openhands-1   | [agent-canvas] ERROR: On SELinux hosts, check bind-mount labels (Docker :z or :Z).
openhands-1   | [agent-canvas] ERROR: Workspace directory is not writable: /projects
openhands-1   | [agent-canvas] ERROR: Underlying error: mktemp: failed to create file via template ‘/projects/.agent-canvas-probe.XXXXXXXX’: Permission denied
openhands-1   | [agent-canvas] ERROR: Grant uid 10001 access to the affected host path using ownership or ACLs.
openhands-1   | [agent-canvas] ERROR: Existing project files also need read/write access.
openhands-1   | [agent-canvas] ERROR: Use the actual host bind-mount path corresponding to /projects.
openhands-1   | [agent-canvas] ERROR: On SELinux hosts, check bind-mount labels (Docker :z or :Z).
openhands-1   | [agent-canvas] ERROR: Workspace directory is not writable: /projects
openhands-1   | [agent-canvas] ERROR: Underlying error: mktemp: failed to create file via template ‘/projects/.agent-canvas-probe.XXXXXXXX’: Permission denied
openhands-1   | [agent-canvas] ERROR: Grant uid 10001 access to the affected host path using ownership or ACLs.
openhands-1   | [agent-canvas] ERROR: Existing project files also need read/write access.
openhands-1   | [agent-canvas] ERROR: Use the actual host bind-mount path corresponding to /projects.
openhands-1   | [agent-canvas] ERROR: On SELinux hosts, check bind-mount labels (Docker :z or :Z).
postgres-1    | 2026-12-24 10:22:50.718 UTC [82] ERROR:  permission denied to create extension "vector"
postgres-1    | 2026-12-24 10:22:50.718 UTC [82] HINT:  Must be superuser to create this extension.
postgres-1    | 2026-12-24 10:22:50.718 UTC [82] STATEMENT:  CREATE EXTENSION IF NOT EXISTS "vector"
postgres-1    | 2026-12-24 10:22:52.518 UTC [82] ERROR:  permission denied to create extension "vector"
postgres-1    | 2026-12-24 10:22:52.518 UTC [82] HINT:  Must be superuser to create this extension.
postgres-1    | 2026-12-24 10:22:52.518 UTC [82] STATEMENT:  CREATE EXTENSION IF NOT EXISTS "vector"
postgres-1    | 2026-12-24 10:23:07.181 UTC [107] ERROR:  relation "_prisma_migrations" does not exist at character 28
postgres-1    | 2026-12-24 10:23:07.181 UTC [107] STATEMENT:  SELECT migration_name FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL
postgres-1    | 2026-12-24 10:23:10.245 UTC [113] ERROR:  relation "LiteLLM_VerificationTokenView" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.245 UTC [113] STATEMENT:  SELECT 1 FROM "LiteLLM_VerificationTokenView" LIMIT 1
postgres-1    | 2026-12-24 10:23:10.256 UTC [116] ERROR:  relation "MonthlyGlobalSpend" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.256 UTC [116] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpend" LIMIT 1
postgres-1    | 2026-12-24 10:23:10.323 UTC [115] ERROR:  relation "Last30dKeysBySpend" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.323 UTC [115] STATEMENT:  SELECT 1 FROM "Last30dKeysBySpend" LIMIT 1
postgres-1    | 2026-12-24 10:23:10.336 UTC [116] ERROR:  relation "Last30dModelsBySpend" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.336 UTC [116] STATEMENT:  SELECT 1 FROM "Last30dModelsBySpend" LIMIT 1
postgres-1    | 2026-12-24 10:23:10.347 UTC [116] ERROR:  relation "MonthlyGlobalSpendPerKey" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.347 UTC [116] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerKey" LIMIT 1
postgres-1    | 2026-12-24 10:23:10.353 UTC [116] ERROR:  relation "MonthlyGlobalSpendPerUserPerKey" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.353 UTC [116] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerUserPerKey" LIMIT 1
postgres-1    | 2026-12-24 10:23:10.361 UTC [116] ERROR:  relation "DailyTagSpend" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.361 UTC [116] STATEMENT:  SELECT 1 FROM "DailyTagSpend" LIMIT 1
postgres-1    | 2026-12-24 10:23:10.369 UTC [113] ERROR:  relation "Last30dTopEndUsersSpend" does not exist at character 15
postgres-1    | 2026-12-24 10:23:10.369 UTC [113] STATEMENT:  SELECT 1 FROM "Last30dTopEndUsersSpend" LIMIT 1
litellm-1     | #------------------------------------------------------------#
litellm-1     | 
litellm-1     |  Thank you for using LiteLLM! - Krrish & Ishaan
litellm-1     | 
litellm-1     | 
litellm-1     | 
litellm-1     | Give Feedback / Get Help: https://github.com/BerriAI/litellm/issues/new
litellm-1     | 
litellm-1     | 
litellm-1     | 10:23:09 - LiteLLM Proxy:WARNING: login_throttle.py:126 - trusted_proxy_ranges is not set or not a valid list of ranges, so failed Admin UI sign-in attempts are limited per source address and username only. Set it to the address ranges of the proxies in front of LiteLLM, or to an empty list when clients connect directly, to also limit each source address across usernames.
litellm-1     | LiteLLM: Proxy initialized with Config, Set models:
litellm-1     | 2026-12-24 10:23:09,217 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_api_key_startTime_idx on LiteLLM_SpendLogs concurrently
litellm-1     |     coder
litellm-1     |     general
litellm-1     |     embeddings
litellm-1     | query-engine ac9d7041ed77bcc8a8dbd2ab6616b39013829574
litellm-1     | {"timestamp":"2026-12-24T10:23:10.055680Z","level":"INFO","fields":{"message":"Started query engine http server on http://127.0.0.1:44417","ip":"127.0.0.1","port":"44417"},"target":"query_engine::server"}
litellm-1     | 10:23:10 - LiteLLM Proxy:WARNING: destructive_migrations.py:226 - Destructive migration 20261210013000_restore_daily_team_spend_key is waiting: 0 live workers report another newest migration, 1 of the 1 workers on 20261210090000_organization_budget_email saw another one in the last 3600s
litellm-1     | 10:23:11 - LiteLLM Proxy:WARNING: proxy_server.py:2320 - gc.freeze pinned 2360047 startup objects
litellm-1     | INFO:     Application startup complete.
litellm-1     | INFO:     Uvicorn running on http://0.0.0.0:4000 (Press CTRL+C to quit)
litellm-1     | 2026-12-24 10:23:11,340 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_litellm_call_id_idx on LiteLLM_SpendLogs concurrently
litellm-1     | INFO:     172.18.0.1:49046 - "GET /health/liveliness HTTP/1.1" 200 OK
litellm-1     | INFO:     172.18.0.1:49060 - "GET /health/readiness HTTP/1.1" 200 OK
litellm-1     | 2026-12-24 10:23:13,352 - litellm_proxy_extras - INFO - Building index LiteLLM_DailyUserSpend_api_key_date_idx on LiteLLM_DailyUserSpend concurrently
activepieces-worker-1  | AP_CONTAINER_TYPE: WORKER
activepieces-worker-1  | AP_PORT: 80
activepieces-worker-1  | Auto-generating AP_WORKER_TOKEN...
activepieces-worker-1  | Starting Activepieces (WORKER mode)
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:43.907Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Release version detected from package.json","release":{"version":"0.95.0"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:44.163Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Worker started, polling for jobs...","apiUrl":"http://activepieces-app/api/","socketUrl":{"url":"http://activepieces-app","path":"/api/socket.io"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:44.229Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:44.294Z","level":"warn","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Failed to load the AI model catalog; models will be returned without metadata","error":"[\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\nZodError: [\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\n    at fetchCatalog (/usr/src/app/packages/server/utils/src/model-catalog.ts:63:29)\n    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)","catalog":{"url":"https://cdn.activepieces.com/ai/model-catalog.json"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:45.317Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:47.281Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:51.086Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:56.111Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Connected to API server via Socket.IO"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:56.197Z","level":"info","service":"activepieces-worker","environment":"prod","version":"0.95.0","msg":"Worker settings loaded","executionMode":"UNSANDBOXED","sandboxMemoryLimitKb":"1048576"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:56.203Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Starting poll loops","concurrency":1}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:56.204Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Polling worker started","workerIndex":0}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:22:56.204Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Health server listening","port":80}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.218Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-surveymonkey","version":"0.3.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.228Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-vidnoz","version":"0.0.9","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.246Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-onenote","version":"0.5.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.251Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-todo","version":"0.6.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.328Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-zendesk","version":"0.6.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.480Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-medullar","version":"0.3.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.491Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-wonderchat","version":"0.1.9","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.532Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-power-bi","version":"0.4.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.532Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-zoho-campaigns","version":"0.3.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.606Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-hugging-face","version":"0.3.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.751Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-youcanbookme","version":"0.2.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.755Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-datafuel","version":"0.2.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.768Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-predict-leads","version":"0.2.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.773Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-chatbase","version":"0.3.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.780Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-copper","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.926Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-serpstat","version":"0.2.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.932Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-time-ops","version":"0.1.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.956Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-netlify","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.973Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-personal-ai","version":"0.1.9","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:13.979Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-close","version":"0.3.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:14.135Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-poper","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:14.143Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-xml","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:14.162Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-aianswer","version":"0.2.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:14.162Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-webscraping-ai","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:23:14.168Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-wufoo","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
```
