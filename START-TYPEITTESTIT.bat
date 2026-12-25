@echo off
setlocal
cd /d "%~dp0"
echo GOATTYPE - your website, running on this computer only
echo.
if not exist package.json (
  echo ERROR: package.json was not found in this folder.
  echo Open the folder containing this file in VS Code.
  pause
  exit /b 1
)
echo Installing dependencies...
call npm install
if errorlevel 1 (
  echo.
  echo npm install failed. Run "npm config get prefix" and "npm config get cache" in VS Code.
  pause
  exit /b 1
)
echo.
echo Starting. Open http://localhost:4321 in your browser. Close this window to stop.
call npm run dev
pause
