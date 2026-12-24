# Red-team runtime smoke test

Generated: 2026-12-24T11:25:52Z

- docker compose up exit code: 0

## Compose status
```
NAME                            IMAGE                                                                                                              COMMAND                  SERVICE               CREATED          STATUS                             PORTS
activepieces-app                ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-app      43 seconds ago   Up 31 seconds (healthy)            127.0.0.1:8080->80/tcp
redteam-activepieces-worker-1   ghcr.io/activepieces/activepieces:0.95.0@sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39   "tini -- ./docker-en…"   activepieces-worker   43 seconds ago   Up 30 seconds (healthy)            80/tcp
redteam-litellm-1               ghcr.io/berriai/litellm:main-stable@sha256:985c86adab944dc7d8dc88ff8a1b8d325c221b196c965ab1747f29eb5a33fc07        "/app/docker-entrypo…"   litellm               43 seconds ago   Up 31 seconds                      3000/tcp, 4001/tcp, 127.0.0.1:4000->4000/tcp
redteam-open-webui-1            ghcr.io/open-webui/open-webui:main@sha256:f910de1a833329094ae470cf4dafadebd11dbc597e18a40023e6dc1ae551edd6         "bash start.sh"          open-webui            43 seconds ago   Up 30 seconds (health: starting)   127.0.0.1:3000->8080/tcp
redteam-openhands-1             ghcr.io/openhands/agent-canvas:1.59.0@sha256:8b0f0d55aa98d05dec02df9e1f579d7d53efcddd153c7b06f73dbb8aabec1fdf      "tini -- /opt/agent-…"   openhands             46 seconds ago   Up 41 seconds                      127.0.0.1:8000->8000/tcp
redteam-postgres-1              pgvector/pgvector:0.8.0-pg14@sha256:c55d7e7deac05dde62139e0ded4fcf4f58363656cbc382dbea82fbed995aa767               "docker-entrypoint.s…"   postgres              46 seconds ago   Up 41 seconds (healthy)            5432/tcp
redteam-valkey-1                valkey/valkey:8-alpine@sha256:082126f460d612af52b7266ca1b20e870a2f03487c680fabd1d6c053f6d2d6b1                     "tini -- docker-entr…"   valkey                46 seconds ago   Up 41 seconds (healthy)            6379/tcp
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
postgres-1        | 2026-12-24 11:25:12.479 UTC [1] LOG:  starting PostgreSQL 14.19 (Debian 14.19-1.pgdg12+1) on x86_64-pc-linux-gnu, compiled by gcc (Debian 12.2.0-14+deb12u1) 12.2.0, 64-bit
postgres-1             | 2026-12-24 11:25:12.480 UTC [1] LOG:  listening on IPv4 address "0.0.0.0", port 5432
postgres-1             | 2026-12-24 11:25:12.480 UTC [1] LOG:  listening on IPv6 address "::", port 5432
postgres-1             | 2026-12-24 11:25:12.481 UTC [1] LOG:  listening on Unix socket "/var/run/postgresql/.s.PGSQL.5432"
postgres-1             | 2026-12-24 11:25:12.486 UTC [68] LOG:  database system was shut down at 2026-12-24 11:25:12 UTC
postgres-1             | 2026-12-24 11:25:12.493 UTC [1] LOG:  database system is ready to accept connections
postgres-1             | 2026-12-24 11:25:53.260 UTC [119] ERROR:  relation "_prisma_migrations" does not exist at character 28
postgres-1             | 2026-12-24 11:25:53.260 UTC [119] STATEMENT:  SELECT migration_name FROM _prisma_migrations WHERE finished_at IS NOT NULL AND rolled_back_at IS NULL
postgres-1             | 2026-12-24 11:25:54.020 UTC [121] LOG:  could not receive data from client: Connection reset by peer
postgres-1             | 2026-12-24 11:25:56.343 UTC [125] ERROR:  relation "LiteLLM_VerificationTokenView" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.343 UTC [125] STATEMENT:  SELECT 1 FROM "LiteLLM_VerificationTokenView" LIMIT 1
postgres-1             | 2026-12-24 11:25:56.425 UTC [125] ERROR:  relation "MonthlyGlobalSpend" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.425 UTC [125] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpend" LIMIT 1
postgres-1             | 2026-12-24 11:25:56.435 UTC [127] ERROR:  relation "Last30dKeysBySpend" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.435 UTC [127] STATEMENT:  SELECT 1 FROM "Last30dKeysBySpend" LIMIT 1
postgres-1             | 2026-12-24 11:25:56.444 UTC [127] ERROR:  relation "Last30dModelsBySpend" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.444 UTC [127] STATEMENT:  SELECT 1 FROM "Last30dModelsBySpend" LIMIT 1
postgres-1             | 2026-12-24 11:25:56.520 UTC [127] ERROR:  relation "MonthlyGlobalSpendPerKey" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.520 UTC [127] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerKey" LIMIT 1
postgres-1             | 2026-12-24 11:25:56.528 UTC [125] ERROR:  relation "MonthlyGlobalSpendPerUserPerKey" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.528 UTC [125] STATEMENT:  SELECT 1 FROM "MonthlyGlobalSpendPerUserPerKey" LIMIT 1
postgres-1             | 2026-12-24 11:25:56.539 UTC [125] ERROR:  relation "DailyTagSpend" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.539 UTC [125] STATEMENT:  SELECT 1 FROM "DailyTagSpend" LIMIT 1
postgres-1             | 2026-12-24 11:25:56.546 UTC [125] ERROR:  relation "Last30dTopEndUsersSpend" does not exist at character 15
postgres-1             | 2026-12-24 11:25:56.546 UTC [125] STATEMENT:  SELECT 1 FROM "Last30dTopEndUsersSpend" LIMIT 1
open-webui-1           | 2026-12-24 11:25:43.154 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/data_config.json?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fdata_config.json=&etag=%222e85f0eac205cf444bdf97ede4935603ca6a0416%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 11:25:43.160 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/data_config.json?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fdata_config.json=&etag=%222e85f0eac205cf444bdf97ede4935603ca6a0416%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 11:25:43.171 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/models/sentence-transformers/all-MiniLM-L6-v2/xet-read-token/1110a243fdf4706b3f48f1d95db1a4f5529b4d41 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 11:25:44.275 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model.xml "HTTP/1.1 307 Temporary Redirect"
open-webui-1           | 2026-12-24 11:25:44.285 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 11:25:44.295 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model.xml=&etag=%225d24a16700f0198908929370f59330fb8d486b1b%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 11:25:44.433 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino/openvino_model_qint8_quantized.xml "HTTP/1.1 307 Temporary Redirect"
activepieces-app  | {"timestamp":"2026-12-24T11:25:56.638Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-discourse","version":"0.4.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:56.811Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-salsa","version":"0.1.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:56.853Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-retune","version":"0.3.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:56.870Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-resend","version":"0.6.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:56.902Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-teams","version":"0.10.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:56.906Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-outlook-calendar","version":"0.5.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.088Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-store","version":"0.7.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.106Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-grist","version":"0.4.2","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.112Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-teams-bot","version":"0.1.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.135Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-google-slides","version":"0.4.9","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.147Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-docusign","version":"0.3.10","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.322Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-copy-ai","version":"0.1.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.351Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-tidycal","version":"0.3.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.351Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-saleor","version":"0.1.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.359Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-voipstudio","version":"0.2.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.433Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-wordpress","version":"0.9.8","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.626Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-saastic","version":"0.2.6","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.626Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-sendgrid","version":"0.7.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.643Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-microsoft-365-people","version":"0.3.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.651Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-mailer-lite","version":"0.10.7","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.660Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-spotify","version":"0.8.1","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.850Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-barcode-lookup","version":"0.0.11","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.863Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-dimo","version":"0.3.9","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.867Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-smoove","version":"0.1.9","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
activepieces-app       | {"timestamp":"2026-12-24T11:25:57.889Z","level":"info","service":"activepieces-api","environment":"prod","version":"0.95.0","msg":"[pieceMetadataService#create] Piece version installed","piece":{"name":"@activepieces/piece-stability-ai","version":"0.4.5","previousVersion":null,"type":"OFFICIAL"},"platform":{}}
litellm-1  | #                                                            #
litellm-1              | #------------------------------------------------------------#
litellm-1              | 
litellm-1              |  Thank you for using LiteLLM! - Krrish & Ishaan
litellm-1              | 
openhands-1       | {"message": "Workspace retention is enabled but the configured root /home/openhands/.openhands/workspaces/automation-runs does not exist on this host; no workspace will be purged.", "severity": "WARNING"}
valkey-1          | 6:M 24 Dec 2026 11:25:10.762 * oO0OoO0OoO0Oo Valkey is starting oO0OoO0OoO0Oo
openhands-1            | [agent-canvas] Automation Server is ready on port 18001
openhands-1            | [agent-canvas] Starting frontend + proxy on port 8000...
openhands-1            | [agent-canvas] WARNING: Embedding the session API key in frontend HTML; publish port 8000 on host loopback only.
openhands-1            | [agent-canvas] All services started. Unified entry point: http://0.0.0.0:8000/
openhands-1            | 
openhands-1            | Static-server + proxy listening on http://:::8000/canvas/
open-webui-1           | 2026-12-24 11:25:44.454 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
openhands-1            |   Static dir: /opt/agent-canvas/frontend
activepieces-worker-1  | AP_CONTAINER_TYPE: WORKER
activepieces-worker-1  | AP_PORT: 80
open-webui-1           | 2026-12-24 11:25:44.478 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/openvino%2Fopenvino_model_qint8_quantized.xml?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Fopenvino%2Fopenvino_model_qint8_quantized.xml=&etag=%227152d195a075cf3f3dc3c3d6308d845f88e0117f%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 11:25:45.618 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2/resolve/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py "HTTP/1.1 307 Temporary Redirect"
open-webui-1           | 2026-12-24 11:25:45.631 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: HEAD https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1           | 2026-12-24 11:25:45.642 | INFO     | httpx._client:_send_single_request:1025 - HTTP Request: GET https://huggingface.co/api/resolve-cache/models/sentence-transformers/all-MiniLM-L6-v2/1110a243fdf4706b3f48f1d95db1a4f5529b4d41/train_script.py?%2Fsentence-transformers%2Fall-MiniLM-L6-v2%2Fresolve%2F1110a243fdf4706b3f48f1d95db1a4f5529b4d41%2Ftrain_script.py=&etag=%2282b47b6277499b8f17d139d0c651a6f961c06124%22 "HTTP/1.1 200 OK"
open-webui-1           | Fetching 30 files:  23%|██▎       | 7/30 [00:00<00:00, 61.91it/s]Fetching 30 files:  47%|████▋     | 14/30 [00:01<00:01,  8.41it/s]Fetching 30 files:  57%|█████▋    | 17/30 [00:01<00:01,  7.54it/s]Fetching 30 files:  63%|██████▎   | 19/30 [00:02<00:01,  6.29it/s]Fetching 30 files:  73%|███████▎  | 22/30 [00:02<00:00,  8.10it/s]Fetching 30 files:  80%|████████  | 24/30 [00:02<00:00,  8.22it/s]Fetching 30 files:  87%|████████▋ | 26/30 [00:04<00:01,  3.16it/s]Fetching 30 files:  90%|█████████ | 27/30 [00:04<00:00,  3.50it/s]Fetching 30 files:  93%|█████████▎| 28/30 [00:05<00:00,  3.62it/s]Fetching 30 files:  97%|█████████▋| 29/30 [00:05<00:00,  3.86it/s]Fetching 30 files: 100%|██████████| 30/30 [00:05<00:00,  3.70it/s]Fetching 30 files: 100%|██████████| 30/30 [00:05<00:00,  5.41it/s]
open-webui-1           | 2026-12-24 11:25:48.582 | INFO     | sentence_transformers.base.model:_load_modules:1022 - Loading SentenceTransformer model from /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41.
open-webui-1           | Loading weights:   0%|          | 0/103 [00:00<?, ?it/s]Loading weights: 100%|██████████| 103/103 [00:00<00:00, 5859.87it/s]
open-webui-1           | [1mBertModel LOAD REPORT[0m from: /app/backend/data/cache/embedding/models/models--sentence-transformers--all-MiniLM-L6-v2/snapshots/1110a243fdf4706b3f48f1d95db1a4f5529b4d41
open-webui-1           | Key                     | Status     |  | 
open-webui-1           | ------------------------+------------+--+-
open-webui-1           | embeddings.position_ids | UNEXPECTED |  | 
open-webui-1           | 
open-webui-1           | Notes:
activepieces-worker-1  | Auto-generating AP_WORKER_TOKEN...
activepieces-worker-1  | Starting Activepieces (WORKER mode)
open-webui-1           | - UNEXPECTED:	can be ignored when loading from different task/architecture; not ok if you expect identical arch.
litellm-1              | 
open-webui-1           | 2026-12-24 11:25:48.866 | INFO     | open_webui.main:lifespan:476 - Installing external dependencies of functions and tools...
open-webui-1           | 2026-12-24 11:25:48.899 | INFO     | open_webui.utils.plugin:install_frontmatter_requirements:561 - No requirements found in frontmatter.
open-webui-1           | 2026-12-24 11:25:48.908 | INFO     | open_webui.utils.automations:scheduler_worker_loop:124 - Scheduler worker started (timer poll interval: 1s, scheduler poll interval: 10s)
valkey-1               | 6:M 24 Dec 2026 11:25:10.762 * Valkey version=8.1.13, bits=64, commit=00000000, modified=1, pid=6, just started
valkey-1               | 6:M 24 Dec 2026 11:25:10.762 * Configuration loaded
valkey-1               | 6:M 24 Dec 2026 11:25:10.763 * monotonic clock: POSIX clock_gettime
valkey-1               | 6:M 24 Dec 2026 11:25:10.765 * Running mode=standalone, port=6379.
valkey-1               | 6:M 24 Dec 2026 11:25:10.765 * Server initialized
valkey-1               | 6:M 24 Dec 2026 11:25:10.767 * Creating AOF base file appendonly.aof.1.base.rdb on server start
valkey-1               | 6:M 24 Dec 2026 11:25:10.769 * Creating AOF incr file appendonly.aof.1.incr.aof on server start
valkey-1               | 6:M 24 Dec 2026 11:25:10.769 * Ready to accept connections tcp
litellm-1              | 
litellm-1              | Give Feedback / Get Help: https://github.com/BerriAI/litellm/issues/new
litellm-1              | 
litellm-1              | 
litellm-1              | 11:25:55 - LiteLLM Proxy:WARNING: login_throttle.py:126 - trusted_proxy_ranges is not set or not a valid list of ranges, so failed Admin UI sign-in attempts are limited per source address and username only. Set it to the address ranges of the proxies in front of LiteLLM, or to an empty list when clients connect directly, to also limit each source address across usernames.
litellm-1              | LiteLLM: Proxy initialized with Config, Set models:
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
openhands-1            | {"asctime": "2026-12-24 11:25:43,475", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:38440 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:38440", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 11:25:53,497", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:48030 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:48030", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
openhands-1            | {"asctime": "2026-12-24 11:25:57,809", "levelname": "INFO", "name": "uvicorn.access", "message": "127.0.0.1:39152 - \"GET /alive HTTP/1.1\" 200", "http.client_ip": "127.0.0.1:39152", "http.method": "GET", "http.url": "/alive", "http.version": "1.1", "http.status_code": 200}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:25.599Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Release version detected from package.json","release":{"version":"0.95.0"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:25.794Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Worker started, polling for jobs...","apiUrl":"http://activepieces-app/api/","socketUrl":{"url":"http://activepieces-app","path":"/api/socket.io"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:25.798Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:25.829Z","level":"warn","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Failed to load the AI model catalog; models will be returned without metadata","error":"[\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\nZodError: [\n  {\n    \"code\": \"invalid_key\",\n    \"origin\": \"record\",\n    \"issues\": [\n      {\n        \"code\": \"invalid_value\",\n        \"values\": [\n          \"openai\",\n          \"openrouter\",\n          \"anthropic\",\n          \"azure\",\n          \"google\",\n          \"activepieces\",\n          \"cloudflare-gateway\",\n          \"custom\",\n          \"bedrock\",\n          \"vertex\",\n          \"mistral\",\n          \"xai\",\n          \"deepseek\",\n          \"zai\",\n          \"qwen\",\n          \"minimax\",\n          \"moonshot\",\n          \"meta\",\n          \"nvidia\",\n          \"cohere\",\n          \"litellm\"\n        ],\n        \"path\": [],\n        \"message\": \"Invalid option: expected one of \\\"openai\\\"|\\\"openrouter\\\"|\\\"anthropic\\\"|\\\"azure\\\"|\\\"google\\\"|\\\"activepieces\\\"|\\\"cloudflare-gateway\\\"|\\\"custom\\\"|\\\"bedrock\\\"|\\\"vertex\\\"|\\\"mistral\\\"|\\\"xai\\\"|\\\"deepseek\\\"|\\\"zai\\\"|\\\"qwen\\\"|\\\"minimax\\\"|\\\"moonshot\\\"|\\\"meta\\\"|\\\"nvidia\\\"|\\\"cohere\\\"|\\\"litellm\\\"\"\n      }\n    ],\n    \"path\": [\n      \"providers\",\n      \"vercel-gateway\"\n    ],\n    \"message\": \"Invalid key in record\"\n  }\n]\n    at fetchCatalog (/usr/src/app/packages/server/utils/src/model-catalog.ts:63:29)\n    at process.processTicksAndRejections (node:internal/process/task_queues:104:5)","catalog":{"url":"https://cdn.activepieces.com/ai/model-catalog.json"}}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:26.875Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:28.475Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:33.481Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:38.486Z","level":"error","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Socket.IO connection error","error":"websocket error"}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:43.509Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Connected to API server via Socket.IO"}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:43.583Z","level":"info","service":"activepieces-worker","environment":"prod","version":"0.95.0","msg":"Worker settings loaded","executionMode":"UNSANDBOXED","sandboxMemoryLimitKb":"1048576"}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:43.590Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Starting poll loops","concurrency":1}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:43.592Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Polling worker started","workerIndex":0}
activepieces-worker-1  | {"timestamp":"2026-12-24T11:25:43.594Z","level":"info","service":"activepieces-worker","environment":"production","version":"0.95.0","msg":"Health server listening","port":80}
litellm-1              |     coder
litellm-1              |     general
litellm-1              |     embeddings
litellm-1              | 2026-12-24 11:25:55,476 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_api_key_startTime_idx on LiteLLM_SpendLogs concurrently
litellm-1              | query-engine ac9d7041ed77bcc8a8dbd2ab6616b39013829574
litellm-1              | {"timestamp":"2026-12-24T11:25:56.291321Z","level":"INFO","fields":{"message":"Started query engine http server on http://127.0.0.1:33969","ip":"127.0.0.1","port":"33969"},"target":"query_engine::server"}
litellm-1              | 11:25:56 - LiteLLM Proxy:WARNING: destructive_migrations.py:226 - Destructive migration 20261210013000_restore_daily_team_spend_key is waiting: 0 live workers report another newest migration, 1 of the 1 workers on 20261210090000_organization_budget_email saw another one in the last 3600s
litellm-1              | 11:25:57 - LiteLLM Proxy:WARNING: proxy_server.py:2320 - gc.freeze pinned 2359891 startup objects
litellm-1              | INFO:     Application startup complete.
litellm-1              | INFO:     Uvicorn running on http://0.0.0.0:4000 (Press CTRL+C to quit)
litellm-1              | 2026-12-24 11:25:57,535 - litellm_proxy_extras - INFO - Building index LiteLLM_SpendLogs_litellm_call_id_idx on LiteLLM_SpendLogs concurrently
litellm-1              | INFO:     172.18.0.1:46378 - "GET /health/liveliness HTTP/1.1" 200 OK
litellm-1              | INFO:     172.18.0.1:46390 - "GET /health/readiness HTTP/1.1" 200 OK
```
