@echo off
rem Сборка Spectrum: компилирует оболочку (C#, .NET Framework 4.8 — встроен в Windows 10/11) в папку bin.
rem Интерфейс и уроки (папка web) не требуют сборки — правки видны после перезапуска программы.
rem Установщик для распространения собирается командой:  python tools\make_installer.py  (результат — папка installer).
chcp 65001 >nul
cd /d "%~dp0src"
dotnet build -c Release -o "%~dp0bin"
if errorlevel 1 (echo ОШИБКА СБОРКИ & pause & exit /b 1)
echo.
echo Готово: %~dp0bin\Spectrum.exe
pause
