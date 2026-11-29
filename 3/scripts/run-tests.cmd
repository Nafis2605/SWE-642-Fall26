@echo off
rem Author: Fahim Arsad Nafis
rem Link: https://www.linkedin.com/in/fahim-arsad/
rem SWE 642 - Assignment 3
rem
rem Runs the backend tests and then the frontend tests. Neither of them needs MySQL.

cd /d "%~dp0.."

echo == Backend tests ==
pushd backend
call mvnw.cmd test
if errorlevel 1 exit /b 1
popd

echo == Frontend tests ==
pushd frontend
call npx ng test --watch=false
if errorlevel 1 exit /b 1
popd

echo All tests passed.
