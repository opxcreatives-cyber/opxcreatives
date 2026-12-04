@echo off
setlocal
title OPX Creatives - Update Media
cd /d "%~dp0"
echo ==================================================
echo   OPX CREATIVES  ^|  Update Media
echo ==================================================
echo.
set "PY="
where py >nul 2>nul && set "PY=py -3"
if not defined PY (where python >nul 2>nul && set "PY=python")
if not defined PY (where python3 >nul 2>nul && set "PY=python3")
if not defined PY (
  echo [ERROR] Python 3 was not found on this computer.
  echo.
  echo Install it from https://www.python.org/downloads/ and tick
  echo "Add python.exe to PATH" during setup, then run this file again.
  echo.
  pause
  exit /b 1
)
%PY% "%~dp0update_media.py" %*
echo.
pause
