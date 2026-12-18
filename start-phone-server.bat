@echo off
title Sachin Wedding & Events Planner - Booking App Server
cd /d "%~dp0"
echo ============================================================
echo   Sachin Wedding ^& Events Planner - Booking App
echo ============================================================
echo.
echo   PC Browser:    http://localhost:8080
for /f "tokens=2 delims=:" %%a in ('ipconfig ^| findstr /c:"IPv4 Address"') do (
  for /f "tokens=* delims= " %%b in ("%%a") do (
    echo   Phone (Wi-Fi): http://%%b:8080
  )
)
echo.
echo   Press Ctrl+C to stop the server.
echo ============================================================
echo.
start "" http://localhost:8080
python -m http.server 8080 --directory www --bind 0.0.0.0
pause
