#!/usr/bin/env bash
# Runs the Spring Boot API on http://localhost:8080 (needs MySQL running).
cd "$(dirname "$0")/../backend" || exit 1
./mvnw spring-boot:run
