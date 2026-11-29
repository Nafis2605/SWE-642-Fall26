#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# SWE 642 - Assignment 3
#
# Stops the MySQL container. The saved surveys stay in the Docker volume.

cd "$(dirname "$0")/.." || exit 1
docker compose down
