#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# Link: https://www.linkedin.com/in/fahim-arsad/
# SWE 642 - Assignment 3
#
# Stops the MySQL container. The saved surveys stay in the Docker volume.

cd "$(dirname "$0")/.." || exit 1
docker compose down
