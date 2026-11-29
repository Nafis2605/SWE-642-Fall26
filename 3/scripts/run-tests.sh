#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# Link: https://www.linkedin.com/in/fahim-arsad/
# SWE 642 - Assignment 3
#
# Runs the backend tests and then the frontend tests. Neither of them needs MySQL.

cd "$(dirname "$0")/.." || exit 1

echo "== Backend tests =="
(cd backend && ./mvnw test) || exit 1

echo "== Frontend tests =="
(cd frontend && npx ng test --watch=false) || exit 1

echo "All tests passed."
