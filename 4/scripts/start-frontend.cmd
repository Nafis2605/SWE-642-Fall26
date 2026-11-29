@echo off
rem Author: Fahim Arsad Nafis
rem SWE 642 - Assignment 4
rem
rem Starts the React app on http://localhost:5173. It installs the npm packages first if they
rem are missing.

cd /d "%~dp0..\frontend"
if not exist node_modules (
  call npm install
  if errorlevel 1 exit /b 1
)
call npm run dev
