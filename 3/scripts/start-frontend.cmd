@echo off
rem Runs the Angular app on http://localhost:4200.
cd /d "%~dp0..\frontend"
if not exist node_modules (
  call npm install
  if errorlevel 1 exit /b 1
)
call npm start
