@echo off
rem Stops MySQL. The data is kept in the survey-data volume.
cd /d "%~dp0.."
docker compose down
