@echo off
cd /d "%~dp0"
if not exist node_modules\electron\dist\electron.exe (
  echo Electron is not installed correctly. Running npm install...
  call npm install
)
call npm start
