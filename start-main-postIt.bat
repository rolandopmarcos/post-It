@echo off
@echo Starting Backend API...


cd /postitpage.git/ "%~dp0"
start "Login server" cmd /k "node index.js"
timeout /t 3 /nobreak >nul


@echo Back end started.
exit

