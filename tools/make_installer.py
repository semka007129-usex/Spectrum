"""
Сборка установщика Spectrum.

    python tools/make_installer.py

1. Собирает программу (src, .NET Framework 4.8) в build/app и обновляет папку bin.
2. Упаковывает программу + папку web + LICENSE.txt в build/payload.zip
   (картинки, музыка и видео уже сжаты — их кладём без повторного сжатия, так быстрее).
3. Собирает маленький uninstall.exe и установщик Spectrum-Setup.exe (внутри — payload.zip и uninstall.exe).
4. Кладёт в папку installer/:  Spectrum-Setup-<версия>.exe  и  Spectrum-Setup-<версия>.zip  (exe + инструкция).
Версия берётся из src/Spectrum.csproj (<Version>).
"""
import os, re, shutil, struct, subprocess, sys, tempfile, zipfile
from pathlib import Path

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
BUILD = os.path.join(ROOT, "build")
OUT = os.path.join(ROOT, "installer")
# 1.6: файлы разработчика никогда не попадают к пользователям (UPDATE_GUIDE.md, планы, любые .md, временные файлы)
EXCLUDE = re.compile(r"(?i)(^|/)(update_guide[^/]*|plan_[^/]*\.md|[^/]*\.md|[^/]*\.log|\.claude/.*|_ne_cache/.*|thumbs\.db|desktop\.ini)$")
STORED = {".jpg", ".jpeg", ".png", ".webp", ".gif", ".mp3", ".ogg", ".oga", ".mp4", ".webm", ".woff2", ".zip"}
MACHINES = {"x86": 0x014C, "x64": 0x8664, "arm64": 0xAA64}


def verify_machine(binary, arch, name):
    offset = struct.unpack_from("<I", binary, 60)[0]
    if (binary[:2] != b"MZ" or binary[offset:offset+4] != b"PE\0\0"
            or struct.unpack_from("<H", binary, offset+4)[0] != MACHINES[arch]):
        raise ValueError(f"{name}: expected {arch} binary")


def archive_previous(folder, pattern, current, extra=()):
    """Archive other versions without overwriting files already in the archive."""
    folder = Path(folder)
    old = [p for p in folder.iterdir() if p.is_file() and p.name not in current
           and re.fullmatch(pattern, p.name, re.IGNORECASE)]
    if not old:
        return
    old.extend(folder / name for name in extra if (folder / name).is_file())
    archive = Path(OUT) / "старые версии"
    archive.mkdir(exist_ok=True)
    if archive.resolve().parent != Path(OUT).resolve():
        raise ValueError(f"Unexpected archive path: {archive}")
    for path in old:
        target = archive / path.name
        n = 1
        while target.exists():
            n += 1
            target = archive / f"{path.stem} ({n}){path.suffix}"
        path.rename(target)
        print("Сохранена предыдущая версия:", target)


def verify_no_installers(names):
    """Reject nested distribution artifacts in the application payload."""
    for name in names:
        parts = name.lower().replace("\\", "/").split("/")
        if ("installer" in parts[:-1]
                or re.fullmatch(r"spectrum-(?:setup|education|portable).*\.(?:exe|zip|msix|msixbundle|msixupload)", parts[-1])):
            raise ValueError(f"Distribution artifact in application payload: {name}")


def run(args, cwd):
    print(">", " ".join(args))
    r = subprocess.run(args, cwd=cwd)
    if r.returncode:
        sys.exit("Ошибка сборки: " + " ".join(args))


def clean(path):
    # удаляем только папки внутри build/
    assert os.path.abspath(path).startswith(BUILD + os.sep), path
    if os.path.isdir(path):
        shutil.rmtree(path)


def main():
    csproj = open(os.path.join(ROOT, "src", "Spectrum.csproj"), encoding="utf-8").read()
    version = re.search(r"<Version>([^<]+)</Version>", csproj).group(1)
    print("Spectrum", version)
    os.makedirs(BUILD, exist_ok=True)

    # 1. программа
    app = os.path.join(BUILD, "app")
    clean(app)
    run(["dotnet", "build", "-t:Rebuild", "-c", "Release", "-p:PlatformTarget=AnyCPU", "-o", app], os.path.join(ROOT, "src"))
    os.makedirs(os.path.join(ROOT, "bin"), exist_ok=True)
    try:
        for name in os.listdir(app):
            src = os.path.join(app, name)
            dst = os.path.join(ROOT, "bin", name)
            if os.path.isdir(src):
                shutil.copytree(src, dst, dirs_exist_ok=True)
            else:
                shutil.copy2(src, dst)
    except PermissionError:
        # Spectrum из bin запущен — установщику это не мешает (он собирается из build/app)
        print("! bin не обновлён: закрой Spectrum и запусти build.bat")

    # 2. архив программы
    payload = os.path.join(BUILD, "payload.zip")
    n = 0
    with zipfile.ZipFile(payload, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        def put(path, arc):
            nonlocal n
            if EXCLUDE.search(arc) and arc != "LICENSE.txt":
                print("  пропущен файл разработчика:", arc)
                return
            ext = os.path.splitext(path)[1].lower()
            z.write(path, arc, compress_type=zipfile.ZIP_STORED if ext in STORED else zipfile.ZIP_DEFLATED)
            n += 1
        for base, _, files in os.walk(app):
            for f in files:
                p = os.path.join(base, f)
                put(p, os.path.relpath(p, app).replace(os.sep, "/"))
        web = os.path.join(ROOT, "web")
        for base, _, files in os.walk(web):
            for f in files:
                p = os.path.join(base, f)
                put(p, "web/" + os.path.relpath(p, web).replace(os.sep, "/"))
        put(os.path.join(ROOT, "LICENSE.txt"), "LICENSE.txt")
        put(os.path.join(ROOT, "setup", "License.en.txt"), "LICENSE.en.txt")
    print("payload.zip:", n, "файлов,", round(os.path.getsize(payload) / 1048576), "МБ")
    with zipfile.ZipFile(payload) as z:
        names = z.namelist()
        verify_no_installers(names)
        for arch in MACHINES:
            name = f"runtimes/win-{arch}/native/WebView2Loader.dll"
            verify_machine(z.read(name), arch, name)
        if "WebView2Loader.dll" in names:
            raise ValueError("An architecture-specific DLL in the root can override AnyCPU runtime selection")
        bad = [i for i in names if EXCLUDE.search(i)]
    assert not bad, "В установщик попали файлы разработчика: " + ", ".join(bad)
    print(f"Проверен архив программы: {len(names)} файлов, вложенных установщиков нет.")

    # Список поставляемых файлов вшит в деинсталлятор. Личные файлы в папке установки не трогаем.
    with open(os.path.join(BUILD, "installed-files.txt"), "w", encoding="utf-8") as manifest:
        manifest.write("\n".join(names))

    # 3. деинсталлятор и установщик (разные папки obj, чтобы сборки не мешали друг другу)
    setup = os.path.join(ROOT, "setup")
    for flavor, out in (("Uninstall", "uninstall"), ("Setup", "setup")):
        o = os.path.join(BUILD, out)
        clean(o)
        run(["dotnet", "build", "-t:Rebuild", "-c", "Release", f"-p:Flavor={flavor}", f"-p:Version={version}",
             f"-p:IntermediateOutputPath=obj\\{flavor}\\", "-o", o], setup)

    with tempfile.TemporaryDirectory(prefix="spectrum-setup-", dir=BUILD) as staging:
        publish(version, staging)


def publish(version, staging):
    # Проверяем весь комплект в build/ перед заменой файлов в installer/.
    os.makedirs(OUT, exist_ok=True)
    exe_name = f"Spectrum-Setup-{version}.exe"
    exe = os.path.join(staging, exe_name)
    shutil.copy2(os.path.join(BUILD, "setup", "Spectrum-Setup.exe"), exe)
    howto = (
        f"Spectrum {version} — установка\r\n\r\n"
        "Рекомендуем установить обновление поверх старой версии в ту же папку. Удалять Spectrum не нужно. Имя и прогресс сохранятся.\r\n\r\n"
        f"1. Если вы скачали ZIP, распакуйте архив. Запустите {exe_name}.\r\n"
        "2. Выберите «Русский» или «English» в первом окне. Позже язык можно переключить в главном меню рядом с кнопкой звука.\r\n"
        "3. Примите лицензионное соглашение, выберите папку и ярлыки, нажмите «Установить».\r\n"
        "4. Выбранные ярлыки Spectrum появятся на рабочем столе или в меню «Пуск».\r\n\r\n"
        "Windows 10 (x86 или x64) и Windows 11 (x64 или ARM64). Разрядность выбирается автоматически.\r\n"
        "Требуются .NET Framework 4.8 (на ARM64 — 4.8.1) и Microsoft Edge WebView2 Runtime.\r\n"
        "Если WebView2 не установлен, мастеру понадобится интернет для его загрузки.\r\n"
        "Для установки только для своего пользователя права администратора не требуются.\r\n\r\n"
        "Установщик без цифровой подписи. Перед запуском убедитесь, что получили файл из надёжного источника.\r\n\r\n"
        "Удаление: «Параметры → Приложения → Spectrum» или файл uninstall.exe в папке программы.\r\n\r\n"
        "Программа разработана с помощью Claude Code (Anthropic) по заданию и под руководством mrsemkaz.\r\n"
        "© 2026 mrsemkaz · Telegram: @mrsemkaz · Discord: mrsemkaz · semka007129@gmail.com\r\n"
    )
    howto_en = (
        f"Spectrum {version} — installation\r\n\r\n"
        "We recommend installing over the previous version in the same folder. No need to uninstall Spectrum. Your name and progress will be kept.\r\n\r\n"
        f"1. If you downloaded a ZIP archive, extract it first. Run {exe_name}.\r\n"
        "2. Choose English or Русский in the first dialog. You can switch languages later in the main menu next to the sound button.\r\n"
        "3. Accept the license agreement, choose the installation folder and shortcuts, and click Install.\r\n"
        "4. The selected Spectrum shortcuts will appear on the desktop or in the Start menu.\r\n\r\n"
        "Windows 10 (x86 or x64) and Windows 11 (x64 or ARM64). The architecture is selected automatically.\r\n"
        "Requires .NET Framework 4.8 (4.8.1 on ARM64) and Microsoft Edge WebView2 Runtime.\r\n"
        "Setup needs internet access to download WebView2 if it is missing.\r\n"
        "Administrator rights are not required for a per-user installation.\r\n\r\n"
        "This installer is unsigned. Make sure you obtained it from a trusted source before running it.\r\n\r\n"
        "To remove Spectrum, open Windows Settings → Apps → Spectrum, or run uninstall.exe from the installation folder.\r\n\r\n"
        "Developed with Claude Code (Anthropic), under the direction of mrsemkaz.\r\n"
        "© 2026 mrsemkaz · Telegram: @mrsemkaz · Discord: mrsemkaz · semka007129@gmail.com\r\n"
    )
    readmes = {"Как установить.txt": howto, "How to install.txt": howto_en}
    for name, instructions in readmes.items():
        with open(os.path.join(staging, name), "wb") as f:
            f.write(instructions.encode("utf-8-sig"))
    zip_name = f"Spectrum-Setup-{version}.zip"
    zpath = os.path.join(staging, zip_name)
    with zipfile.ZipFile(zpath, "w", zipfile.ZIP_DEFLATED, compresslevel=6) as z:
        z.write(exe, exe_name)
        for name, instructions in readmes.items():
            z.writestr(name, instructions.encode("utf-8-sig"))
        z.write(os.path.join(ROOT, "LICENSE.txt"), "LICENSE.txt")
        z.write(os.path.join(ROOT, "setup", "License.en.txt"), "LICENSE.en.txt")
    with zipfile.ZipFile(zpath) as z:
        expected = {exe_name, *readmes, "LICENSE.txt", "LICENSE.en.txt"}
        if set(z.namelist()) != expected or len(z.namelist()) != len(expected):
            raise ValueError("Unexpected files in the distribution ZIP")
        problem = z.testzip()
        if problem:
            raise ValueError(f"Corrupt distribution ZIP entry: {problem}")
        print(f"Проверен ZIP: {len(expected)} файлов, включая один актуальный EXE.")
    archive_previous(OUT, r"Spectrum-Setup-[\d.]+\.(exe|zip)", {exe_name, zip_name}, readmes)
    for name in (exe_name, zip_name, *readmes):
        os.replace(os.path.join(staging, name), os.path.join(OUT, name))
    for name in (exe_name, zip_name):
        print(os.path.join("installer", name), round(os.path.getsize(os.path.join(OUT, name)) / 1048576, 1), "МБ")


if __name__ == "__main__":
    main()
