@echo off
setlocal
cd /d "%~dp0"
if not exist node_modules (
  echo Installing dependencies...
  call npm install
)
echo Building Windows app...
call npm run dist:win
echo.
echo Done. Check dist\ folder.
pause
