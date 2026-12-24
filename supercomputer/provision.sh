#!/usr/bin/env bash
# Provision the single-PC stack inside Ubuntu on WSL2 (run as the normal WSL user).
# Usage: cd ~/stack && ./provision.sh
set -euo pipefail

STACK_DIR="$(cd "$(dirname "$0")" && pwd)"
SKIP_MEDIA="${SKIP_MEDIA:-0}"

log() { printf '\n==> %s\n' "$*"; }

log "Installing base packages"
sudo apt-get update -y
sudo DEBIAN_FRONTEND=noninteractive apt-get install -y \
  ca-certificates curl git jq openssl python3 python3-venv python3-pip ffmpeg

if ! command -v docker >/dev/null 2>&1; then
  log "Installing Docker Engine"
  curl -fsSL https://get.docker.com | sudo sh
  sudo systemctl enable --now docker
  sudo usermod -aG docker "$USER"
else
  sudo systemctl enable --now docker
fi

if [ ! -x "$HOME/.local/bin/llama" ] && ! command -v llama >/dev/null 2>&1; then
  log "Installing llama.cpp CLI (llama serve)"
  curl -LsSf https://llama.app/install.sh | sh
else
  log "llama.cpp CLI already present"
fi

if [ ! -x "$HOME/.local/bin/uv" ] && ! command -v uv >/dev/null 2>&1; then
  log "Installing uv"
  curl -LsSf https://astral.sh/uv/install.sh | sh
else
  log "uv already present"
fi
export PATH="$HOME/.local/bin:$PATH"

if [ ! -f "$STACK_DIR/.env" ]; then
  log "Generating .env with fresh secrets"
  cp "$STACK_DIR/.env.example" "$STACK_DIR/.env"
  POSTGRES_PASSWORD="$(openssl rand -hex 24)"
  LITELLM_MASTER_KEY="sk-$(openssl rand -hex 24)"
  LITELLM_DB_PASSWORD="$(openssl rand -hex 24)"
  OPENWEBUI_DB_PASSWORD="$(openssl rand -hex 24)"
  OPENWEBUI_SECRET_KEY="$(openssl rand -hex 32)"
  ACTIVEPIECES_DB_PASSWORD="$(openssl rand -hex 24)"
  AP_ENCRYPTION_KEY="$(openssl rand -hex 16)"
  AP_JWT_SECRET="$(openssl rand -hex 32)"
  sed -i \
    -e "s|^POSTGRES_PASSWORD=.*|POSTGRES_PASSWORD=${POSTGRES_PASSWORD}|" \
    -e "s|^LITELLM_MASTER_KEY=.*|LITELLM_MASTER_KEY=${LITELLM_MASTER_KEY}|" \
    -e "s|^LITELLM_DB_PASSWORD=.*|LITELLM_DB_PASSWORD=${LITELLM_DB_PASSWORD}|" \
    -e "s|^OPENWEBUI_DB_PASSWORD=.*|OPENWEBUI_DB_PASSWORD=${OPENWEBUI_DB_PASSWORD}|" \
    -e "s|^OPENWEBUI_SECRET_KEY=.*|OPENWEBUI_SECRET_KEY=${OPENWEBUI_SECRET_KEY}|" \
    -e "s|^ACTIVEPIECES_DB_PASSWORD=.*|ACTIVEPIECES_DB_PASSWORD=${ACTIVEPIECES_DB_PASSWORD}|" \
    -e "s|^AP_ENCRYPTION_KEY=.*|AP_ENCRYPTION_KEY=${AP_ENCRYPTION_KEY}|" \
    -e "s|^AP_JWT_SECRET=.*|AP_JWT_SECRET=${AP_JWT_SECRET}|" \
    "$STACK_DIR/.env"
  chmod 600 "$STACK_DIR/.env"
else
  log "Keeping existing .env"
fi

mkdir -p "$STACK_DIR/projects"
chmod -R a+rwX "$STACK_DIR/projects"

log "Applying Valkey memory-overcommit setting"
echo 'vm.overcommit_memory=1' | sudo tee /etc/sysctl.d/99-valkey.conf >/dev/null
sudo sysctl vm.overcommit_memory=1 >/dev/null || true

log "Starting the core services with Docker Compose"
sudo docker compose -p supercomputer --env-file "$STACK_DIR/.env" -f "$STACK_DIR/docker-compose.yml" up -d

log "Preparing the LangGraph agent workspace"
mkdir -p "$HOME/agents"
if [ ! -x "$HOME/agents/.venv/bin/python" ]; then
  uv venv "$HOME/agents/.venv"
fi
uv pip install --python "$HOME/agents/.venv/bin/python" langgraph "langgraph-checkpoint-postgres" fastapi "uvicorn[standard]" httpx

if [ "$SKIP_MEDIA" != "1" ]; then
  if [ ! -d "$HOME/ComfyUI" ]; then
    log "Cloning ComfyUI"
    git clone --depth 1 https://github.com/Comfy-Org/ComfyUI.git "$HOME/ComfyUI"
  fi
  if [ ! -x "$HOME/ComfyUI/.venv/bin/python" ]; then
    log "Creating ComfyUI virtualenv (PyTorch CUDA download is large)"
    uv venv "$HOME/ComfyUI/.venv"
    PYTORCH_INDEX_URL="${PYTORCH_INDEX_URL:-https://download.pytorch.org/whl/cu128}"
    uv pip install --python "$HOME/ComfyUI/.venv/bin/python" torch torchvision torchaudio --index-url "$PYTORCH_INDEX_URL"
    uv pip install --python "$HOME/ComfyUI/.venv/bin/python" -r "$HOME/ComfyUI/requirements.txt"
  fi
fi

log "Stack provisioned"
printf 'Open these on Windows after the containers become healthy:\n'
printf '  Open WebUI     http://localhost:3000\n'
printf '  Activepieces   http://localhost:8080\n'
printf '  OpenHands      http://localhost:8000\n'
printf '  LiteLLM        http://localhost:4000\n'
printf '  ComfyUI        http://localhost:8188 (start it with the example systemd unit)\n'
printf 'Next: start llama.cpp model servers on 8081-8083 (see README), then open the UIs.\n'
