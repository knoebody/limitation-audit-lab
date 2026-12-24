# Red-team runtime smoke test

Generated: 2026-12-24T10:38:20Z

- docker compose up exit code: 0

## Compose status
```
NAME                            IMAGE                                                                                                              COMMAND                  SERVICE               CREATED          STATUS                             PORTS
activepieces-app                ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-app      44 seconds ago   Up 31 seconds (healthy)            127.0.0.1:8080->80/tcp
redteam-activepieces-worker-1   ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-worker   44 seconds ago   Up 31 seconds (healthy)            80/tcp
redteam-litellm-1               ghcr.io/berriai/litellm:main-stable@sha256:985c86adab944dc7d8dc88ff8a1b8d325c221b196c965ab1747f29eb5a33fc07        "/app/docker-entrypo…"   litellm               44 seconds ago   Up 31 seconds                      3000/tcp, 4001/tcp, 127.0.0.1:4000->4000/tcp
redteam-open-webui-1            ghcr.io/open-webui/open-webui:main@sha256:f910de1a833329094ae470cf4dafadebd11dbc597e18a40023e6dc1ae551edd6         "bash start.sh"          open-webui            44 seconds ago   Up 30 seconds (health: starting)   127.0.0.1:3000->8080/tcp
redteam-openhands-1             ghcr.io/openhands/agent-canvas:1.59.0@sha256:8b0f0d55aa98d05dec02df9e1f579d7d53efcddd153c7b06f73dbb8aabec1fdf      "tini -- /opt/agent-…"   openhands             47 seconds ago   Up 42 seconds                      127.0.0.1:8000->8000/tcp
redteam-postgres-1              pgvector/pgvector:0.8.0-pg14@sha256:c55d7e7deac05dde62139e0ded4fcf4f58363656cbc382dbea82fbed995aa767               "docker-entrypoint.s…"   postgres              47 seconds ago   Up 42 seconds (healthy)            5432/tcp
redteam-valkey-1                valkey/valkey:8-alpine@sha256:082126f460d612af52b7266ca1b20e870a2f03487c680fabd1d6c053f6d2d6b1                     "tini -- docker-entr…"   valkey                47 seconds ago   Up 42 seconds (healthy)            6379/tcp
```

## HTTP probes

- LiteLLM-liveliness (http://127.0.0.1:4000/health/liveliness): HTTP 200 (after up to 180 s readiness wait)
- LiteLLM-readiness (http://127.0.0.1:4000/health/readiness): HTTP 200 (after up to 180 s readiness wait)
- OpenWebUI (http://127.0.0.1:3000/health): HTTP 200 (after up to 180 s readiness wait)
- Activepieces (http://127.0.0.1:8080/api/v1/health): HTTP 200 (after up to 180 s readiness wait)
- OpenHands-alive (http://127.0.0.1:8000/alive): HTTP 200 (after up to 180 s readiness wait)
- OpenHands-canvas (http://127.0.0.1:8000/canvas/): HTTP 200 (after up to 180 s readiness wait)

## Service logs (tail)

```
openhands-1            | [agent-canvas] Automation Server is ready on port 18001
postgres-1             | 
openhands-1            | [agent-canvas] Starting frontend + proxy on port 8000...
open-webui-1           | 2026-12-24 10:38:03.094 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/data_config.json?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fdata_config.json=&etag=%222e85f0eac205cf444bdf97ede4935603ca6a0416%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:38:03.104 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/data_config.json?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fdata_config.json=&etag=%222e85f0eac205cf444bdf97ede4935603ca6a0416%22 "HTTP/1.1 200 OK"
litellm-1              | 
litellm-1              |  Thank you for using LiteLLM! - Krrish & Ishaan
litellm-1              | 
litellm-1              | 
litellm-1              | 
litellm-1              | Give Feedback / Get Help: https://github.com/BerriAI/litellm/issues/new
litellm-1              | 
litellm-1              | 
litellm-1              | 10:38:12 - LiteLLM Proxy:WARNING: login_throttle.py:126 - trusted_proxy_ranges is not set or not a valid list of ranges, so failed Admin UI sign-in attempts are limited per source address and username only. Set it to the address ranges of the proxies in front of LiteLLM, or to an empty list when clients connect directly, to also limit each source address across usernames.
litellm-1              | LiteLLM: Proxy initialized with Config, Set models:
litellm-1              |     coder
litellm-1              |     general
litellm-1              |     embeddings
litellm-1              | query-engine ac9d7041ed77bcc8a8dbd2ab6616b39013829574
litellm-1              | {"timestamp":"2026-12-24T10:38:13.209972Z","level":"INFO","fields":{"message":"Started query engine http server on http://127.0.0.1:41083","ip":"127.0.0.1","port":"41083"},"target":"query_engine::server"}
litellm-1              | 10:38:13 - LiteLLM Proxy:WARNING: destructive_migrations.py:226 - Destructive migration 20261210013000_restore_daily_team_spend_key is waiting: 0 live workers report another newest migration, 1 of the 1 workers on 20261210090000_organization_budget_email saw another one in the last 3600s
litellm-1              | 10:38:13 - LiteLLM Proxy:WARNING: proxy_server.py:2320 - gc.freeze pinned 2359904 startup objects
litellm-1              | INFO:     Application startup complete.
litellm-1              | INFO:     Uvicorn running on http://0.0.0.0:4000 (Press CTRL+C to quit)
litellm-1              | 2026-12-24 10:38:14,677 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_litellm_call_id_idx on LiteLLM_SpendLogs concurrently
litellm-1              | 2026-12-24 10:38:16,685 - litellm_proxy_extras - INFO - Building index LiteLLM_DailyUserSpend_api_key_date_idx on LiteLLM_DailyUserSpend concurrently
litellm-1              | 2026-12-24 10:38:18,692 - litellm_proxy_extras - INFO - Building index LiteLLM_EndUserTable_restricted_idx on LiteLLM_EndUserTable concurrently
litellm-1              | 2026-12-24 10:38:20,707 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_session_id_idx on LiteLLM_SpendLogs concurrently
postgres-1             | 2026-12-24 10:37:40.267 UTC [1] LOG:  starting PostgreSQL 14.19 (Debian 14.19-1.pgdg12+1) on x86_64-pc-linux-gnu, compiled by gcc (Debian 12.2.0-14+deb12u1) 12.2.0, 64-bit
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.432Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-appfollow","version":"0.2.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
postgres-1             | 2026-12-24 10:37:40.267 UTC [1] LOG:  listening on IPv4 address "0.0.0.0", port 5432
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.435Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-youform","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
openhands-1            | [agent-canvas] WARNING: Embedding the session API key in frontend HTML; publish port 8000 on host loopback only.
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.438Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-pushbullet","version":"0.3.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
openhands-1            | [agent-canvas] All services started. Unified entry point: http://0.0.0.0:8000/
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.476Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-baserow","version":"0.12.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.476Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-bettermode","version":"0.4.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.599Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-circle","version":"0.3.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.613Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-binance","version":"0.6.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:20.613Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-gitea","version":"0.2.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.093Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-clickup","version":"0.10.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.105Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-autocalls","version":"0.1.10","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.237Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-certopus","version":"0.4.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.237Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-chatfly","version":"0.1.10","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.237Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-lofty","version":"0.2.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.237Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-gcloud-pubsub","version":"0.1.12","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.294Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-flowlu","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
valkey-1               | 8:M 24 Dec 2026 10:37:38.622 * oO0OoO0OoO0Oo Valkey is starting oO0OoO0OoO0Oo
valkey-1               | 8:M 24 Dec 2026 10:37:38.622 * Valkey version=8.1.13, bits=64, commit=00000000, modified=1, pid=8, just started
valkey-1               | 8:M 24 Dec 2026 10:37:38.622 * Configuration loaded
valkey-1               | 8:M 24 Dec 2026 10:37:38.623 * monotonic clock: POSIX clock_gettime
valkey-1               | 8:M 24 Dec 2026 10:37:38.624 * Running mode=standalone, port=6379.
litellm-1              | INFO:     172.18.0.1:58416 - "GET /health/liveliness HTTP/1.1" 200 OK
litellm-1              | INFO:     172.18.0.1:58428 - "GET /health/readiness HTTP/1.1" 200 OK
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.413Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-lets-calendar","version":"0.1.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.424Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-facebook-leads","version":"0.5.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.437Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-airtop","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.505Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-facebook-pages","version":"0.4.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.642Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-constant-contact","version":"0.4.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.670Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-magicslides","version":"0.1.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.773Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-savvycal","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.780Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-deepl","version":"0.3.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.805Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-workable","version":"0.3.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T10:38:21.851Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-logrocket","version":"0.1.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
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
postgres-1             | 2026-12-24 10:37:40.268 UTC [1] LOG:  listening on IPv6 address "::", port 5432
postgres-1             | 2026-12-24 10:37:40.268 UTC [1] LOG:  listening on Unix socket "/var/run/postgresql/.s.PGSQL.5432"
openhands-1            |   /redoc -> http://127.0.0.1:18000
openhands-1            |   /docs -> http://127.0.0.1:18000
openhands-1            |   /api -> http://127.0.0.1:18000
openhands-1            |   * (default) -> static files + SPA fallback
openhands-1            | 
openhands-1            | {"asctime": "2026-12-24 10:38:01,013", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:39310 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:39310", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 10:38:11,045", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:55600 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:55600", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 10:38:21,060", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:51516 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:51516", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 10:38:21,788", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:51520 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:51520", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
valkey-1               | 8:M 24 Dec 2026 10:37:38.625 * Server initialized
valkey-1               | 8:M 24 Dec 2026 10:37:38.626 * Creating AOF base file appendonly.aof.1.base.rdb on server start
valkey-1               | 8:M 24 Dec 2026 10:37:38.627 * Creating AOF incr file appendonly.aof.1.incr.aof on server start
valkey-1               | 8:M 24 Dec 2026 10:37:38.627 * Ready to accept connections tcp
activepieces-worker-1  | AP_CONTAINER_TYPE: WORKER
open-webui-1           | 2026-12-24 10:38:03.116 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/models/sentence-transformers/all-MiniLM-L6-v2/xet-read-token/1110a243fdf4706b3f48f1d95db1a4f5529b4d41 "HTTP/1.1 200 OK"
activepieces-worker-1  | AP_PORT: 80
activepieces-worker-1  | Auto-generating AP_WORKER_TOKEN...
activepieces-worker-1  | Starting Activepieces (WORKER mode)
open-webui-1           | 2026-12-24 10:38:04.850 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model.xml "HTTP/1.1 307 Temporary Redirect"
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:50.690Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Release version detected from package.json","release":{"version":"0.95.0"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:51.022Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Worker started, polling for jobs...","apiUrl":"http://activepieces-app/api/","socketUrl":{"url":"http://activepieces-app","path":"/api/socket.io"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:51.025Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
open-webui-1           | 2026-12-24 10:38:04.859 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:38:04.868 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:38:05.151 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model_qint8_quantized.xml "HTTP/1.1 307 Temporary Redirect"
open-webui-1           | 2026-12-24 10:38:05.162 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:38:05.180 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:38:05.758 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py "HTTP/1.1 307 Temporary Redirect"
open-webui-1           | 2026-12-24 10:38:05.767 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 10:38:05.778 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1           | Fetching 30 files:  30%|███       | 9/30 [00:01<00:04,  5.13it/s]Fetching 30 files:  43%|████▎     | 13/30 [00:02<00:02,  6.57it/s]Fetching 30 files:  50%|█████     | 15/30 [00:02<00:02,  6.69it/s]Fetching 30 files:  53%|█████▎    | 16/30 [00:02<00:02,  6.99it/s]Fetching 30 files:  63%|██████▎   | 19/30 [00:02<00:01,  8.42it/s]Fetching 30 files:  83%|████████▎ | 25/30 [00:03<00:00,  8.75it/s]Fetching 30 files:  87%|████████▋ | 26/30 [00:04<00:00,  5.33it/s]Fetching 30 files:  90%|█████████ | 27/30 [00:04<00:00,  4.46it/s]Fetching 30 files:  97%|█████████▋| 29/30 [00:04<00:00,  5.08it/s]Fetching 30 files: 100%|██████████| 30/30 [00:04<00:00,  6.15it/s]
open-webui-1           | 2026-12-24 10:38:07.912 | INFO     | sentence_transformers.base.model:_load_modules:1022 - Loading SentenceTransformer model from /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41.
open-webui-1           | Loading weights:   0%|          | 0/103 [00:00<?, ?it/s]Loading weights: 100%|██████████| 103/103 [00:00<00:00, 12825.86it/s]
open-webui-1           | [1mBertModel LOAD REPORT[0m from: /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41
open-webui-1           | Key                     | Status     |  | 
open-webui-1           | ------------------------+------------+--+-
open-webui-1           | embeddings.position_ids | UNEXPECTED |  | 
open-webui-1           | 
open-webui-1           | Notes:
open-webui-1           | - UNEXPECTED:	can be ignored when loading from different task/architecture; not ok if you expect identical arch.
open-webui-1           | 2026-12-24 10:38:08.030 | INFO     | open_webui.main:lifespan:476 - Installing external dependencies of functions and tools...
open-webui-1           | 2026-12-24 10:38:08.049 | INFO     | open_webui.utils.plugin:install_frontmatter_requirements:561 - No requirements found in frontmatter.
open-webui-1           | 2026-12-24 10:38:08.053 | INFO     | open_webui.utils.automations:scheduler_worker_loop:124 - Scheduler worker started (timer poll interval: 1s, scheduler poll interval: 10s)
postgres-1             | 2026-12-24 10:37:40.271 UTC [66] LOG:  database system was shut down at 2026-12-24 10:37:40 UTC
postgres-1             | 2026-12-24 10:37:40.278 UTC [1] LOG:  database system is ready to accept connections
postgres-1             | 2026-12-24 10:38:11.289 UTC [108] ERROR:  relation "_prisma_migrations" does not exist at character 28
postgres-1             | 2026-12-24 10:38:11.289 UTC [108] STATEMENT:  SELECT migration_name FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL
postgres-1             | 2026-12-24 10:38:13.299 UTC [117] ERROR:  relation "LiteLLM_VerificationTokenView" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.299 UTC [117] STATEMENT:  SELECT 1 FROM "LiteLLM_VerificationTokenView" LIMIT 1
postgres-1             | 2026-12-24 10:38:13.310 UTC [117] ERROR:  relation "MonthlyGlobalSpend" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.310 UTC [117] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpend" LIMIT 1
postgres-1             | 2026-12-24 10:38:13.359 UTC [117] ERROR:  relation "Last30dKeysBySpend" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.359 UTC [117] STATEMENT:  SELECT 1 FROM "Last30dKeysBySpend" LIMIT 1
postgres-1             | 2026-12-24 10:38:13.365 UTC [114] ERROR:  relation "Last30dModelsBySpend" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.365 UTC [114] STATEMENT:  SELECT 1 FROM "Last30dModelsBySpend" LIMIT 1
postgres-1             | 2026-12-24 10:38:13.373 UTC [118] ERROR:  relation "MonthlyGlobalSpendPerKey" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.373 UTC [118] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerKey" LIMIT 1
postgres-1             | 2026-12-24 10:38:13.376 UTC [114] ERROR:  relation "MonthlyGlobalSpendPerUserPerKey" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.376 UTC [114] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerUserPerKey" LIMIT 1
postgres-1             | 2026-12-24 10:38:13.380 UTC [114] ERROR:  relation "DailyTagSpend" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.380 UTC [114] STATEMENT:  SELECT 1 FROM "DailyTagSpend" LIMIT 1
postgres-1             | 2026-12-24 10:38:13.472 UTC [114] ERROR:  relation "Last30dTopEndUsersSpend" does not exist at character 15
postgres-1             | 2026-12-24 10:38:13.472 UTC [114] STATEMENT:  SELECT 1 FROM "Last30dTopEndUsersSpend" LIMIT 1
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:51.044Z","level":"warn","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Failed to load the AI model catalog; models will be returned without metadata","error":"[\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\nZodError: [\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\n    at fetchCatalog (/usr/src/app/packages/server/utils/src/model-catalog.ts:63:29)\n    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)","catalog":{"url":"https://cdn.activepieces.com/ai/model-catalog.json"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:52.180Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:53.591Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:58.607Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Connected to API server via Socket.IO"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:58.669Z","level":"info","service":"activepieces-worker","environment":"prod","version":"0.95.0","msg":"Worker settings loaded","executionMode":"UNSANDBOXED","sandboxMemoryLimitKb":"1048576"}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:58.674Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Starting poll loops","concurrency":1}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:58.677Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Polling worker started","workerIndex":0}
activepieces-worker-1  | {"timestamp":"2026-12-24T10:37:58.678Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Health server listening","port":80}
```
