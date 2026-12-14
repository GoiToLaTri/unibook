#!/bin/bash

SCRIPT_DIR="$HOME/projects/unibook"

cd "$SCRIPT_DIR" || { echo "Error: Failed to navigate to script directory"; exit 1; }

echo "Starting development server..."
echo ""
echo "Navigating to $SCRIPT_DIR"

# Check docker
if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed. Please install Docker to continue."
    exit 1
fi

# Check docker-compose
if docker compose version &> /dev/null; then
	COMPOSE_CMD=(docker compose)
elif command -v docker-compose &> /dev/null; then
	COMPOSE_CMD=(docker-compose)
else
	echo "Error: Neither docker compose nor docker-compose is installed."
	exit 1
fi

SERVICE_NAME="unibook-dev-server"
COMPOSE_FILE="$SCRIPT_DIR/docker/docker-compose.yml"

# Run the development infrastructure using docker-compose

# Mysql
"${COMPOSE_CMD[@]}" -f "$COMPOSE_FILE" -p "$SERVICE_NAME" up -d mysql
# Redis
"${COMPOSE_CMD[@]}" -f "$COMPOSE_FILE" -p "$SERVICE_NAME" up -d redis
# RedisInsight
"${COMPOSE_CMD[@]}" -f "$COMPOSE_FILE" -p "$SERVICE_NAME" up -d redisinsight


echo ""
echo ":::: Container status :::"
"${COMPOSE_CMD[@]}" -f "$COMPOSE_FILE" -p "$SERVICE_NAME" ps