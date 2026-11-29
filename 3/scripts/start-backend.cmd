@echo off
rem Author: Fahim Arsad Nafis
rem Link: https://www.linkedin.com/in/fahim-arsad/
rem SWE 642 - Assignment 3
rem
rem Starts the Spring Boot REST API on http://localhost:8080. MySQL has to be running first.

cd /d "%~dp0..\backend"
call mvnw.cmd spring-boot:run
