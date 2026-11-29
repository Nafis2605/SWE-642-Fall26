#!/usr/bin/env bash
# Runs the backend tests (H2, no MySQL needed) and then the frontend tests.
cd "$(dirname "$0")/.." || exit 1

echo "== Backend tests =="
(cd backend && ./mvnw test) || exit 1

echo "== Frontend tests =="
(cd frontend && npx ng test --watch=false) || exit 1

echo "All tests passed."
