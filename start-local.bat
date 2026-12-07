@echo off
chcp 65001 >nul
cd /d "%~dp0"
title Сайт ЦК — локальний запуск
where node >nul 2>nul || (echo Node.js не знайдено. Встановіть LTS з https://nodejs.org і запустіть знову. & pause & exit /b 1)
echo Версія Node.js:
node -v
rem Перший запуск на цьому комп'ютері: чиста інсталяція, щоб npm підтягнув бінарні модулі саме для Windows
if not exist "node_modules\.local-ok" (
  if exist node_modules rmdir /s /q node_modules
  if exist package-lock.json del /q package-lock.json
)
rem Щоразу звіряємо залежності з package.json (якщо нічого не змінилось — кілька секунд)
echo Перевіряю залежності...
call npm install --no-audit --no-fund || (echo Помилка npm install & pause & exit /b 1)
echo ok> "node_modules\.local-ok"
echo.
echo Сайт: http://localhost:4321/vfk.ukr.education-electro/
echo Зупинити сервер: Ctrl+C у цьому вікні
echo.
call npm run dev -- --open
pause
