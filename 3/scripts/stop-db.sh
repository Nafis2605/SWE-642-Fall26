#!/usr/bin/env bash
# Stops MySQL. The data is kept in the survey-data volume.
cd "$(dirname "$0")/.." || exit 1
docker compose down
