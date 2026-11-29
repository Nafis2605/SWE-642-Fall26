@echo off
rem Author: Fahim Arsad Nafis
rem Link: https://www.linkedin.com/in/fahim-arsad/
rem SWE 642 - Assignment 3
rem
rem Starts the Angular app on http://localhost:4200. It installs the npm packages first if
rem they are missing.

cd /d "%~dp0..\frontend"
if not exist node_modules (
  call npm install
  if errorlevel 1 exit /b 1
)
call npm start
