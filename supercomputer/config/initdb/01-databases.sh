#!/bin/sh
set -eu

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname postgres <<SQL
CREATE ROLE litellm LOGIN PASSWORD '${LITELLM_DB_PASSWORD}';
CREATE ROLE openwebui LOGIN PASSWORD '${OPENWEBUI_DB_PASSWORD}';
CREATE ROLE activepieces LOGIN PASSWORD '${ACTIVEPIECES_DB_PASSWORD}';
ALTER ROLE openwebui SUPERUSER;
ALTER ROLE activepieces SUPERUSER;
CREATE DATABASE litellm OWNER litellm;
CREATE DATABASE openwebui OWNER openwebui;
CREATE DATABASE activepieces OWNER activepieces;
SQL

psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname openwebui -c 'CREATE EXTENSION IF NOT EXISTS vector;'
psql -v ON_ERROR_STOP=1 --username "$POSTGRES_USER" --dbname activepieces -c 'CREATE EXTENSION IF NOT EXISTS vector;'
