# Red-team image reference checks

Generated: 2026-12-24T11:27:15Z

| Image | Result | Digest / details |
|---|---|---|
| pgvector/pgvector:0.8.0-pg14 | OK | sha256:c55d7e7deac05dde62139e0ded4fcf4f58363656cbc382dbea82fbed995aa767 |
| valkey/valkey:8-alpine | OK | sha256:082126f460d612af52b7266ca1b20e870a2f03487c680fabd1d6c053f6d2d6b1 |
| ghcr.io/berriai/litellm:main-stable | OK | sha256:985c86adab944dc7d8dc88ff8a1b8d325c221b196c965ab1747f29eb5a33fc07 |
| ghcr.io/open-webui/open-webui:main | OK | sha256:f910de1a833329094ae470cf4dafadebd11dbc597e18a40023e6dc1ae551edd6 |
| ghcr.io/activepieces/activepieces:0.95.0 | OK | sha256:bd0e6e935689f8a644a912db9511c2d71b944d90a15e128b1eff7535eb1adf39 |
| ghcr.io/openhands/agent-canvas:1.59.0 | OK | sha256:8b0f0d55aa98d05dec02df9e1f579d7d53efcddd153c7b06f73dbb8aabec1fdf |

## Host-gateway probe

Testing whether a container can reach a host listener bound to 127.0.0.1 versus 0.0.0.0 through host.docker.internal (the mapping used by config/litellm.yaml).

- Listener on 127.0.0.1: Unable to find image 'alpine:3.20' locally
3.20: Pulling from library/alpine
25f1d6b1951a: Pulling fs layer
25f1d6b1951a: Download complete
3a030ca3f633: Download complete
d4050d56ebf2: Download complete
25f1d6b1951a: Pull complete
Digest: sha256:d9e853e87e55526f6b2917df91a2115c36dd7c696a35be12163d44e6e2a4b6bc
Status: Downloaded newer image for alpine:3.20
wget: can't connect to remote host (172.17.0.1): Connection refused
BLOCKED
- Listener on 0.0.0.0: REACHABLE
