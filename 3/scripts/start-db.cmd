@echo off
rem Author: Fahim Arsad Nafis
rem Link: https://www.linkedin.com/in/fahim-arsad/
rem SWE 642 - Assignment 3
rem
rem Starts the MySQL database in Docker and waits until it is ready to accept connections.

cd /d "%~dp0.."

docker info >nul 2>&1
if errorlevel 1 (
  echo Docker is not running. Start Docker Desktop and try again.
  exit /b 1
)

docker compose up -d
if errorlevel 1 exit /b 1

echo Waiting for MySQL...
for /l %%i in (1,1,30) do (
  docker compose exec -T survey-db mysqladmin ping -usurvey -psurvey --silent >nul 2>&1 && (
    echo MySQL is ready on port 3306.
    exit /b 0
  )
  timeout /t 2 /nobreak >nul
)

echo MySQL did not start in time. Check it with: docker compose logs survey-db
exit /b 1
