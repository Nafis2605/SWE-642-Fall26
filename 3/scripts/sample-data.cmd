@echo off
rem Author: Fahim Arsad Nafis
rem Link: https://www.linkedin.com/in/fahim-arsad/
rem SWE 642 - Assignment 3
rem
rem Adds the three example surveys from scripts/sample-surveys through the REST API. The
rem backend has to be running.

cd /d "%~dp0"
setlocal enabledelayedexpansion

for %%f in (sample-surveys\*.json) do (
  for /f %%s in ('curl -s -o nul -w "%%{http_code}" -X POST http://localhost:8080/api/surveys -H "Content-Type: application/json" --data @%%f') do set status=%%s
  if not "!status!"=="201" (
    echo Could not add %%f ^(HTTP !status!^). Is the backend running on port 8080?
    exit /b 1
  )
  echo Added %%f
)
