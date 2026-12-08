@echo off
setlocal
cd /d "%~dp0ui"
where node >nul 2>nul || goto :missing
where npm >nul 2>nul || goto :missing
where dotnet >nul 2>nul || goto :missing
call npm ci
if errorlevel 1 goto :failed
call npm run dist:portable
if errorlevel 1 goto :failed
if not exist "..\dist\BetterStepsRecorder_DE_Portable.exe" goto :failed
echo.
echo Portable EXE erfolgreich erstellt:
echo %~dp0dist\BetterStepsRecorder_DE_Portable.exe
pause
exit /b 0
:missing
echo Node.js, npm oder .NET SDK fehlt im PATH.
goto :failed
:failed
echo Erstellung fehlgeschlagen. Bitte die Meldungen oben pruefen.
pause
exit /b 1
