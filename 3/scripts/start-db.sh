#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# Link: https://www.linkedin.com/in/fahim-arsad/
# SWE 642 - Assignment 3
#
# Starts the MySQL database in Docker and waits until it is ready to accept connections.

cd "$(dirname "$0")/.." || exit 1

if ! docker info > /dev/null 2>&1; then
  echo "Docker is not running. Start Docker Desktop and try again."
  exit 1
fi

docker compose up -d || exit 1

echo "Waiting for MySQL..."
for i in $(seq 1 30); do
  if docker compose exec -T survey-db mysqladmin ping -usurvey -psurvey --silent > /dev/null 2>&1; then
    echo "MySQL is ready on port 3306."
    exit 0
  fi
  sleep 2
done

echo "MySQL did not start in time. Check it with: docker compose logs survey-db"
exit 1
