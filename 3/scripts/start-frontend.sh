#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# Link: https://www.linkedin.com/in/fahim-arsad/
# SWE 642 - Assignment 3
#
# Starts the Angular app on http://localhost:4200. It installs the npm packages first if
# they are missing.

cd "$(dirname "$0")/../frontend" || exit 1
if [ ! -d node_modules ]; then
  npm install || exit 1
fi
npm start
