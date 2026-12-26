using System;
using System.Diagnostics;
using System.IO;
using System.IO.Compression;
using System.Linq;
using System.Net;
using Microsoft.Win32;

using static SpectrumSetup.SetupLanguage;

namespace SpectrumSetup;

/// <summary>Вся работа установщика и деинсталлятора, без интерфейса.</summary>
static class Installer
{
    public const string AppName = "Spectrum";
    public const string Exe = "Spectrum.exe";
    public const string Marker = ".spectrum-install";        // признак «эту папку создал установщик Spectrum»
    const string UninstallKey = @"Software\Microsoft\Windows\CurrentVersion\Uninstall\Spectrum";
    const string WebView2Id = "{F3017226-FE2A-4295-8BDF-00C3A9A7E4C5}";
    const string WebView2Bootstrapper = "https://go.microsoft.com/fwlink/p/?LinkId=2124703";

    public static string DefaultDir => Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), "Programs", AppName);
    public static string DataDir => Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), AppName);
    public static string DesktopLink => Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.DesktopDirectory), AppName + ".lnk");
    public static string StartLink => Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Programs), AppName + ".lnk");

    /* ---------- уже установленная версия ---------- */
    public static (string dir, string version) Existing()
    {
        try
        {
            using var k = Registry.CurrentUser.OpenSubKey(UninstallKey);
            var dir = k?.GetValue("InstallLocation") as string;
            if (dir != null && File.Exists(Path.Combine(dir, Exe))) return (dir, k.GetValue("DisplayVersion") as string);
        }
        catch { }
        return (null, null);
    }

    /* ---------- размер и место на диске ---------- */
    public const long Reserve = 20L << 20;
    static string MarkerText => "Spectrum " + Program.Version + "\r\nПапка создана установщиком Spectrum. Удаление: uninstall.exe или «Параметры → Приложения».\r\n";
    public static long PayloadSize()
    {
        using var s = Res.Open("payload.zip");
        if (s == null) return 0;
        using var z = new ZipArchive(s, ZipArchiveMode.Read);
        using var uninstaller = Res.Open("uninstall.exe");
        return z.Entries.Sum(e => e.Length) + uninstaller.Length + System.Text.Encoding.UTF8.GetByteCount(MarkerText);
    }
    public static long FreeSpace(string dir)
    {
        try { return new DriveInfo(Path.GetPathRoot(Path.GetFullPath(dir))).AvailableFreeSpace; } catch { return -1; }
    }
    public static string Mb(long bytes) => bytes < 0 ? "—" : bytes >= 1L << 30 ? (bytes / (double)(1L << 30)).ToString("0.0") + T(" ГиБ", " GiB") : Math.Ceiling(bytes / 1048576.0) + T(" МиБ", " MiB");

    public static bool IsInstallation(string dir)
    {
        try
        {
            var full = Path.GetFullPath(dir).TrimEnd('\\');
            if (full.Length <= Path.GetPathRoot(full).TrimEnd('\\').Length) return false;
            if ((File.GetAttributes(full) & FileAttributes.ReparsePoint) != 0) return false;
            var marker = Path.Combine(full, Marker);
            return File.Exists(marker) && File.ReadLines(marker).FirstOrDefault()?.StartsWith("Spectrum ", StringComparison.Ordinal) == true;
        }
        catch { return false; }
    }

    // Не выходим из каталога установки, в том числе через ссылки и точки соединения.
    static string PayloadPath(string dir, string relative)
    {
        var prefix = Path.GetFullPath(dir).TrimEnd('\\') + "\\";
        var path = Path.GetFullPath(Path.Combine(prefix, relative.Replace('/', '\\')));
        if (!path.StartsWith(prefix, StringComparison.OrdinalIgnoreCase) || path.Length <= prefix.Length)
            throw new InvalidDataException(T("Недопустимый путь в архиве.", "Invalid path in package."));
        for (var item = path.TrimEnd('\\'); item.Length >= prefix.Length; item = Path.GetDirectoryName(item))
            if ((Directory.Exists(item) || File.Exists(item)) && (File.GetAttributes(item) & FileAttributes.ReparsePoint) != 0)
                throw new IOException(T("В папке программы обнаружена ссылка: ", "Unexpected link in the installation folder: ") + item);
        return path;
    }

    public static string CheckDir(string dir)
    {
        try
        {
            if (string.IsNullOrWhiteSpace(dir) || !Path.IsPathRooted(dir)) return T("Укажите полный путь к папке, например C:\\Users\\…\\Spectrum.", "Enter a full folder path, such as C:\\Users\\…\\Spectrum.");
            var full = Path.GetFullPath(dir);
            if (full.TrimEnd('\\').Length <= Path.GetPathRoot(full).TrimEnd('\\').Length)
                return T("Нельзя устанавливать прямо в корень диска — выберите или создайте папку.", "Choose or create a folder inside the drive.");
            if (Directory.Exists(full) && ((File.GetAttributes(full) & FileAttributes.ReparsePoint) != 0 ||
                (Directory.EnumerateFileSystemEntries(full).Any() && !IsInstallation(full))))
                return T("Эта папка не пустая. Выберите пустую папку или новую папку «Spectrum».", "This folder is not empty. Choose an empty folder or create a new Spectrum folder.");
            Directory.CreateDirectory(full);
            var probe = Path.Combine(full, Path.GetRandomFileName());
            using (new FileStream(probe, FileMode.CreateNew, FileAccess.Write, FileShare.None)) { }
            File.Delete(probe);
            return null;
        }
        catch (UnauthorizedAccessException) { return T("Нет прав на запись в эту папку. Выберите папку в своём профиле (например, предложенную по умолчанию) или запустите установщик от имени администратора.", "Setup cannot write to this folder. Choose a folder in your profile, such as the default, or run Setup as administrator."); }
        catch (Exception e) { return T("Не удалось открыть папку: ", "Could not access the folder: ") + e.Message; }
    }

    /* ---------- запущенная программа ---------- */
    public static Process[] Running() => Process.GetProcessesByName("Spectrum");
    public static void CloseRunning()
    {
        foreach (var p in Running())
        {
            try { p.CloseMainWindow(); if (!p.WaitForExit(4000)) { p.Kill(); p.WaitForExit(3000); } } catch { }
        }
    }

#if SETUP
    /* ---------- установка ---------- */
    public class Options { public string Dir; public bool Desktop, StartMenu; }

    public static void Install(Options o, Action<float, string> progress)
    {
        var dir = Path.GetFullPath(o.Dir);
        var error = CheckDir(dir);
        if (error != null) throw new IOException(error);
        progress(0.01f, T("Закрываю запущенную программу…", "Closing Spectrum…"));
        CloseRunning();

        // Обновляем только файлы из пакета. Не очищаем всю выбранную пользователем папку.
        File.WriteAllText(PayloadPath(dir, Marker), "Spectrum " + Program.Version + "\r\n");
        progress(0.03f, T("Распаковываю файлы программы…", "Extracting application files…"));
        using (var s = Res.Open("payload.zip"))
        using (var z = new ZipArchive(s, ZipArchiveMode.Read))
        {
            long total = Math.Max(1, z.Entries.Sum(e => e.Length)), done = 0;
            var buf = new byte[1 << 20];
            int i = 0, n = z.Entries.Count;
            foreach (var e in z.Entries)
            {
                i++;
                var target = PayloadPath(dir, e.FullName);
                if (e.FullName.EndsWith("/")) { Directory.CreateDirectory(target); continue; }
                Directory.CreateDirectory(Path.GetDirectoryName(target));
                using (var src = e.Open())
                using (var dst = new FileStream(target, FileMode.Create, FileAccess.Write, FileShare.None, 1 << 16))
                {
                    int r;
                    while ((r = src.Read(buf, 0, buf.Length)) > 0)
                    {
                        dst.Write(buf, 0, r);
                        done += r;
                        if ((done & 0x3FFFFF) < r) progress(0.03f + 0.80f * done / total, T($"Распаковываю файлы ({i} из {n}): {e.Name}", $"Extracting files ({i} of {n}): {e.Name}"));
                    }
                }
            }
        }

        progress(0.85f, T("Готовлю программу удаления…", "Preparing the uninstaller…"));
        File.WriteAllBytes(PayloadPath(dir, "uninstall.exe"), Res.Bytes("uninstall.exe"));
        File.WriteAllText(Path.Combine(dir, Marker), MarkerText);

        progress(0.88f, T("Создаю ярлыки…", "Creating shortcuts…"));
        var exe = Path.Combine(dir, Exe);
        // свои старые ярлыки (ведут в эту папку) заменяем; чужой ярлык «Spectrum» на другую рабочую копию не трогаем
        foreach (var link in new[] { DesktopLink, StartLink }) if (OwnLink(link, dir)) TryDeleteFile(link);
        if (o.Desktop && !ForeignLink(DesktopLink, dir)) Shortcut(DesktopLink, exe, dir);
        if (o.StartMenu && !ForeignLink(StartLink, dir)) Shortcut(StartLink, exe, dir);

        progress(0.91f, T("Регистрирую программу в Windows…", "Registering Spectrum in Windows…"));
        using (var k = Registry.CurrentUser.CreateSubKey(UninstallKey))
        {
            k.SetValue("DisplayName", T("Spectrum — интерактивные образовательные курсы", "Spectrum — interactive learning courses"));
            k.SetValue("DisplayVersion", Program.Version);
            k.SetValue("Publisher", "mrsemkaz");
            k.SetValue("DisplayIcon", exe + ",0");
            k.SetValue("InstallLocation", dir);
            k.SetValue("UninstallString", "\"" + Path.Combine(dir, "uninstall.exe") + "\"");
            k.SetValue("QuietUninstallString", "\"" + Path.Combine(dir, "uninstall.exe") + "\" /quiet");
            k.SetValue("URLInfoAbout", "https://t.me/mrsemkaz");
            k.SetValue("HelpLink", "https://t.me/mrsemkaz");
            k.SetValue("InstallDate", DateTime.Now.ToString("yyyyMMdd"));
            k.SetValue("EstimatedSize", (int)(DirSize(dir) / 1024), RegistryValueKind.DWord);
            k.SetValue("NoModify", 1, RegistryValueKind.DWord);
            k.SetValue("NoRepair", 1, RegistryValueKind.DWord);
        }

        progress(0.94f, T("Проверяю компонент Microsoft Edge WebView2…", "Checking Microsoft Edge WebView2…"));
        EnsureWebView2(progress);
        SetupLanguage.Save();
        progress(1f, T("Готово!", "Done!"));
    }

    /* ---------- WebView2: встроен в Windows 11 и обновлённую Windows 10; если нет — ставится сам ---------- */
    public static bool HasWebView2()
    {
        string[] keys =
        {
            @"SOFTWARE\WOW6432Node\Microsoft\EdgeUpdate\Clients\" + WebView2Id,
            @"SOFTWARE\Microsoft\EdgeUpdate\Clients\" + WebView2Id,
        };
        foreach (var root in new[] { Registry.LocalMachine, Registry.CurrentUser })
            foreach (var path in keys)
            {
                try
                {
                    using var k = root.OpenSubKey(path);
                    var v = k?.GetValue("pv") as string;
                    if (!string.IsNullOrEmpty(v) && v != "0.0.0.0") return true;
                }
                catch { }
            }
        return false;
    }
    static void EnsureWebView2(Action<float, string> progress)
    {
        if (HasWebView2()) return;
        progress(0.95f, T("Устанавливаю Microsoft Edge WebView2 (нужно подключение к интернету)…", "Installing Microsoft Edge WebView2 (internet connection required)…"));
        var tmp = Path.Combine(Path.GetTempPath(), Guid.NewGuid().ToString("N") + ".exe");
        try
        {
            ServicePointManager.SecurityProtocol |= SecurityProtocolType.Tls12;
            using (var wc = new WebClient()) wc.DownloadFile(WebView2Bootstrapper, tmp);
            using var p = Process.Start(new ProcessStartInfo(tmp, "/silent /install") { UseShellExecute = true });
            if (p == null || !p.WaitForExit(10 * 60 * 1000) || !HasWebView2())
                throw new IOException(T("Компонент WebView2 не найден после установки.", "WebView2 was not detected after installation."));
        }
        catch (Exception e)
        {
            throw new Exception(T("Не удалось установить компонент Microsoft Edge WebView2, без которого Spectrum не откроется. ", "Setup could not install Microsoft Edge WebView2, which Spectrum needs to run. ") +
                T("Подключитесь к интернету и запустите установщик ещё раз или скачайте «WebView2 Runtime» с сайта Microsoft: ", "Connect to the internet and run Setup again, or download the WebView2 Runtime from Microsoft: ") +
                "https://developer.microsoft.com/microsoft-edge/webview2/\n\n(" + e.Message + ")");
        }
        finally { TryDeleteFile(tmp); }
    }

#endif
    /// <summary>Куда ведёт ярлык (или null, если ярлыка нет / его не прочитать).</summary>
    static string LinkTarget(string link)
    {
        if (!File.Exists(link)) return null;
        try
        {
            dynamic shell = Activator.CreateInstance(Type.GetTypeFromProgID("WScript.Shell"));
            return (string)shell.CreateShortcut(link).TargetPath;
        }
        catch { return null; }
    }
    /// <summary>Ярлык создан этой установкой: ведёт в папку программы.</summary>
    static bool OwnLink(string link, string dir)
    {
        var t = LinkTarget(link);
        return t != null && t.StartsWith(dir.TrimEnd('\\') + "\\", StringComparison.OrdinalIgnoreCase);
    }
    /// <summary>Ярлык с тем же именем ведёт на другую существующую копию программы — его оставляем как есть.</summary>
    static bool ForeignLink(string link, string dir)
    {
        var t = LinkTarget(link);
        return t != null && !OwnLink(link, dir) && File.Exists(t);
    }

    static void Shortcut(string link, string target, string dir)
    {
        Directory.CreateDirectory(Path.GetDirectoryName(link));
        var t = Type.GetTypeFromProgID("WScript.Shell");
        dynamic shell = Activator.CreateInstance(t);
        dynamic lnk = shell.CreateShortcut(link);
        lnk.TargetPath = target;
        lnk.WorkingDirectory = dir;
        lnk.IconLocation = target + ",0";
        lnk.Description = T("Spectrum — интерактивные образовательные курсы", "Spectrum — interactive learning courses");
        lnk.Save();
    }

#if UNINSTALL
    /* ---------- удаление ---------- */
    static void RemovePayload(string dir, Action<float, string> progress)
    {
        if (!IsInstallation(dir)) throw new IOException(T("Не найдена метка установки.", "Installation marker missing."));
        using var list = new StreamReader(Res.Open("installed-files.txt"));
        var files = list.ReadToEnd().Split(new[] { '\r', '\n' }, StringSplitOptions.RemoveEmptyEntries);
        var folders = new System.Collections.Generic.HashSet<string>(StringComparer.OrdinalIgnoreCase);
        var root = Path.GetFullPath(dir).TrimEnd('\\');
        for (int i = 0; i < files.Length; i++)
        {
            var file = PayloadPath(dir, files[i]);
            if (File.Exists(file)) File.Delete(file);
            for (var parent = Path.GetDirectoryName(file); parent.Length > root.Length; parent = Path.GetDirectoryName(parent))
                if (!folders.Add(parent)) break;
            if (i % 100 == 0) progress(0.25f + 0.55f * (i + 1) / files.Length, T("Удаляю файлы программы…", "Removing application files…"));
        }
        foreach (var folder in folders.OrderByDescending(f => f.Length))
            try { if (Directory.Exists(folder)) Directory.Delete(folder, false); } catch (IOException) { }
    }

    public static void Uninstall(string dir, bool removeData, Action<float, string> progress)
    {
        progress(0.05f, T("Закрываю программу…", "Closing Spectrum…"));
        CloseRunning();
        progress(0.15f, T("Удаляю ярлыки…", "Removing shortcuts…"));
        foreach (var link in new[] { DesktopLink, StartLink }) if (OwnLink(link, dir)) TryDeleteFile(link);
        progress(0.25f, T("Удаляю файлы программы…", "Removing application files…"));
        string registered;
        using (var key = Registry.CurrentUser.OpenSubKey(UninstallKey))
            registered = key?.GetValue("InstallLocation") as string;
        bool current = !string.IsNullOrEmpty(registered) &&
            string.Equals(Path.GetFullPath(registered).TrimEnd('\\'), Path.GetFullPath(dir).TrimEnd('\\'), StringComparison.OrdinalIgnoreCase);
        RemovePayload(dir, progress);
        if (removeData && Directory.Exists(DataDir))
        {
            progress(0.85f, T("Удаляю прогресс и настройки…", "Removing progress and settings…"));
            if ((File.GetAttributes(DataDir) & FileAttributes.ReparsePoint) != 0)
                throw new IOException(T("Папка данных является ссылкой.", "The data folder is a link."));
            Directory.Delete(DataDir, true);
        }
        progress(0.92f, T("Убираю программу из списка установленных…", "Removing the entry from Installed apps…"));
        if (current) Registry.CurrentUser.DeleteSubKeyTree(UninstallKey, false);
        File.Delete(Path.Combine(dir, Marker));
        progress(1f, T("Готово!", "Done!"));
    }

    /// Удаляем после выхода только сам деинсталлятор и пустую папку.
    public static void ScheduleSelfDelete(string dir)
    {
        try
        {
            var info = new ProcessStartInfo("cmd.exe", "/d /v:off /c ping 127.0.0.1 -n 3 >nul & del /q \"%SPECTRUM_FOLDER%\\uninstall.exe\" & rmdir \"%SPECTRUM_FOLDER%\"")
                { WorkingDirectory = Environment.SystemDirectory, CreateNoWindow = true, UseShellExecute = false, WindowStyle = ProcessWindowStyle.Hidden };
            info.EnvironmentVariables["SPECTRUM_FOLDER"] = Path.GetFullPath(dir);
            Process.Start(info);
        }
        catch { }
    }

#endif

    public static long DirSize(string dir)
    {
        try { return new DirectoryInfo(dir).EnumerateFiles("*", SearchOption.AllDirectories).Sum(f => f.Length); } catch { return 0; }
    }
    static void TryDeleteFile(string f) { try { if (File.Exists(f)) { File.SetAttributes(f, FileAttributes.Normal); File.Delete(f); } } catch { } }
}
