#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# Link: https://www.linkedin.com/in/fahim-arsad/
# SWE 642 - Assignment 3
#
# Adds the three example surveys from scripts/sample-surveys through the REST API. The
# backend has to be running.

cd "$(dirname "$0")" || exit 1
API=http://localhost:8080/api/surveys

for file in sample-surveys/*.json; do
  status=$(curl -s -o /dev/null -w "%{http_code}" -X POST "$API" \
    -H "Content-Type: application/json" --data @"$file")
  if [ "$status" != "201" ]; then
    echo "Could not add $file (HTTP $status). Is the backend running on port 8080?"
    exit 1
  fi
  echo "Added $file"
done
