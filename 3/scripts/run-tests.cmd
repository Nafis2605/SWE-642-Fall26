@echo off
rem Runs the backend tests (H2, no MySQL needed) and then the frontend tests.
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
