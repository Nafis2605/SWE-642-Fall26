#!/usr/bin/env bash
# Author: Fahim Arsad Nafis
# Link: https://www.linkedin.com/in/fahim-arsad/
# SWE 642 - Assignment 3
#
# Starts the Spring Boot REST API on http://localhost:8080. MySQL has to be running first.

cd "$(dirname "$0")/../backend" || exit 1
./mvnw spring-boot:run
