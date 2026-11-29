#!/usr/bin/env bash
# Runs the Angular app on http://localhost:4200.
cd "$(dirname "$0")/../frontend" || exit 1
if [ ! -d node_modules ]; then
  npm install || exit 1
fi
npm start
