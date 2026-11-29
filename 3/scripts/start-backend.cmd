@echo off
rem Runs the Spring Boot API on http://localhost:8080 (needs MySQL running).
cd /d "%~dp0..\backend"
call mvnw.cmd spring-boot:run
