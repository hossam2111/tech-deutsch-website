@echo off
cd /d "%~dp0"
echo Starting Tech Deutsch 2.1 local preview server...
node scripts/serve.mjs --open
pause
