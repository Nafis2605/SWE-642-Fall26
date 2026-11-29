#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# SWE 642 - Assignment 4
#
# Starts the React app on http://localhost:5173. It installs the npm packages first if they
# are missing.

cd "$(dirname "$0")/../frontend" || exit 1
if [ ! -d node_modules ]; then
  npm install || exit 1
fi
npm run dev
