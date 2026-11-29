@echo off
rem Adds the surveys in scripts\sample-surveys through the REST API (needs the backend running).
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
