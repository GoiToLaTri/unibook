#!/bin/bash

SCRIPT_DIR="$HOME/projects/unibook"

cd "$SCRIPT_DIR" || { echo "Error: Failed to navigate to script directory"; exit 1; }

echo "Stopping development infrastructure..."
echo ""
echo "Navigating to $SCRIPT_DIR"

if ! command -v docker &> /dev/null; then
    echo "Error: Docker is not installed. Please install Docker to continue."
    exit 1
fi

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

"${COMPOSE_CMD[@]}" -f "$COMPOSE_FILE" -p "$SERVICE_NAME" down
