@echo off
rem Author: Fahim Arsad Nafis
rem Link: https://www.linkedin.com/in/fahim-arsad/
rem SWE 642 - Assignment 3
rem
rem Stops the MySQL container. The saved surveys stay in the Docker volume.

cd /d "%~dp0.."
docker compose down
