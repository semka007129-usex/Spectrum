using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Globalization;
using System.Text.Json;
using System.Threading.Tasks;
using System.Windows.Forms;
using Microsoft.Web.WebView2.Core;
using Microsoft.Web.WebView2.WinForms;

namespace Spectrum;

/// <summary>
/// Главное окно: хост WebView2, в котором работает интерфейс из папки web\.
/// Связь с интерфейсом — через window.chrome.webview.postMessage (см. web/js/core/host.js).
/// </summary>
public class MainForm : Form
{
    const string Host = "spectrum.app";
    static readonly Color Paper = Color.FromArgb(250, 248, 243);

    readonly WebView2 web;
    readonly string dataDir = Path.Combine(
        Environment.GetFolderPath(Environment.SpecialFolder.ApplicationData), "Spectrum");

    string language;
    bool fullscreen;
    FormWindowState prevState;
    Rectangle prevBounds;

    public MainForm()
    {
        Text = "Spectrum";
        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }
        BackColor = Paper;
        MinimumSize = new Size(960, 620);
        StartPosition = FormStartPosition.CenterScreen;
        Size = new Size(1280, 800);
        WindowState = FormWindowState.Maximized;

        web = new WebView2 { Dock = DockStyle.Fill, DefaultBackgroundColor = Paper };
        Controls.Add(web);
        Load += async (_, _) =>
        {
            try { await InitAsync(); }
            catch (Exception ex)
            {
                if (IsDisposed) return;
                var message = language == "en"
                    ? "Spectrum could not start. Check Microsoft Edge WebView2 and access to your application data folder."
                    : "Не удалось запустить Spectrum. Проверьте Microsoft Edge WebView2 и доступ к папке данных приложения.";
                MessageBox.Show(this, message + Environment.NewLine + ex.Message, Text, MessageBoxButtons.OK, MessageBoxIcon.Error);
                Close();
            }
        };
    }

    async Task InitAsync()
    {
        language = ReadLanguage();
        Directory.CreateDirectory(dataDir);
        // Первое приветствие звучит до первого щелчка. Навигация WebView ограничена локальным Host.
        var options = new CoreWebView2EnvironmentOptions("--autoplay-policy=no-user-gesture-required");
        var env = await CoreWebView2Environment.CreateAsync(null, Path.Combine(dataDir, "WebView2"), options);
        await web.EnsureCoreWebView2Async(env);
        var core = web.CoreWebView2;

        var s = core.Settings;
        s.AreDefaultContextMenusEnabled = false;
        s.IsStatusBarEnabled = false;
        s.AreBrowserAcceleratorKeysEnabled = false;
        s.IsZoomControlEnabled = false;
        s.IsPasswordAutosaveEnabled = false;
        s.IsGeneralAutofillEnabled = false;
#if DEBUG
        s.AreDevToolsEnabled = true;
#else
        s.AreDevToolsEnabled = false;
#endif

        // При повторной сборке с тем же номером версии читаем актуальные ресурсы из папки web.
        // Очистка всего кэша профиля на старте может надолго задержать первое окно.
        try
        {
            await core.CallDevToolsProtocolMethodAsync("Network.setCacheDisabled", "{\"cacheDisabled\":true}");
        }
        catch (Exception ex) when (ex is ArgumentException || ex is InvalidOperationException || ex is System.Runtime.InteropServices.COMException || ex is NotImplementedException)
        {
            // Совместимость с более старыми версиями WebView2.
            try { await core.Profile.ClearBrowsingDataAsync(CoreWebView2BrowsingDataKinds.DiskCache); } catch { }
        }
        core.SetVirtualHostNameToFolderMapping(Host, FindWebRoot(), CoreWebView2HostResourceAccessKind.Allow);

        // Прогресс пользователя хранится в %APPDATA%\Spectrum\progress.json и передаётся в страницу при запуске
        await core.AddScriptToExecuteOnDocumentCreatedAsync(
            "window.__SPECTRUM_SAVE = " + ReadSave() + "; window.__SPECTRUM_HOST = true;" +
            "window.__SPECTRUM_LANG = " + JsonSerializer.Serialize(language) + ";");

        core.WebMessageReceived += OnWebMessage;
        WatchCoverage(core);
        core.NewWindowRequested += (_, e) => { e.Handled = true; OpenExternal(e.Uri); };
        core.NavigationStarting += (_, e) =>
        {
            if (!e.Uri.StartsWith($"https://{Host}/", StringComparison.OrdinalIgnoreCase))
            {
                e.Cancel = true;
                OpenExternal(e.Uri);
            }
        };
        core.Navigate($"https://{Host}/index.html");
    }

    void WatchCoverage(CoreWebView2 core)
    {
        bool? previous = null;
        var timer = new Timer { Interval = 90 };
        void Check(object sender, EventArgs args)
        {
            if (IsDisposed || Disposing || web.IsDisposed || !IsHandleCreated) return;
            timer.Enabled = Visible && WindowState != FormWindowState.Minimized;
            bool hidden = WindowCoverage.Hidden(this);
            if (previous == hidden) return;
            core.PostWebMessageAsJson(hidden ? "{\"type\":\"covered\",\"value\":true}" : "{\"type\":\"covered\",\"value\":false}");
            previous = hidden;
        }
        timer.Tick += Check;
        Disposed += (_, _) => timer.Dispose();
        Activated += Check;
        Deactivate += Check;
        Resize += Check;
        VisibleChanged += Check;
        core.NavigationCompleted += (_, _) => { previous = null; Check(this, EventArgs.Empty); };
    }

    string ReadLanguage()
    {
        try
        {
            var saved = File.ReadAllText(Path.Combine(dataDir, "language.txt")).Trim();
            if (saved == "en" || saved == "ru") return saved;
        }
        catch (IOException) { }
        catch (UnauthorizedAccessException) { }

        return CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "ru" ? "ru" : "en";
    }

    string SavePath => Path.Combine(dataDir, "progress.json");

    string ReadSave()
    {
        try
        {
            if (!File.Exists(SavePath)) return "null";
            var text = File.ReadAllText(SavePath);
            using var _ = JsonDocument.Parse(text); // проверка, что JSON не повреждён
            return _.RootElement.ValueKind == JsonValueKind.Object ? text : "null";
        }
        catch { return "null"; }
    }

    void OnWebMessage(object sender, CoreWebView2WebMessageReceivedEventArgs e)
    {
        if (!e.Source.StartsWith($"https://{Host}/", StringComparison.OrdinalIgnoreCase)) return;
        try
        {
            using var doc = JsonDocument.Parse(e.WebMessageAsJson);
            var root = doc.RootElement;
            switch (root.GetProperty("type").GetString())
            {
                case "save":
                    var tmp = SavePath + ".tmp";
                    File.WriteAllText(tmp, root.GetProperty("data").GetRawText());
                    if (File.Exists(SavePath)) File.Replace(tmp, SavePath, null); else File.Move(tmp, SavePath);
                    break;
                case "toggleFullscreen":
                    SetFullscreen(!fullscreen);
                    break;
                case "setLanguage":
                    var selectedLanguage = root.GetProperty("value").GetString();
                    if (selectedLanguage == "ru" || selectedLanguage == "en")
                    {
                        File.WriteAllText(Path.Combine(dataDir, "language.txt"), selectedLanguage);
                        language = selectedLanguage;
                    }
                    break;
                case "exitFullscreen":
                    SetFullscreen(false);
                    break;
                case "open":
                    OpenExternal(root.GetProperty("url").GetString());
                    break;
                case "quit":
                    Close();
                    break;
            }
        }
        catch (Exception ex) { Debug.WriteLine(ex); }
    }

    /// <summary>Режим «как в играх»: без рамки окна и поверх панели задач.</summary>
    void SetFullscreen(bool on)
    {
        if (on == fullscreen) return;
        SuspendLayout();
        if (on)
        {
            prevState = WindowState;
            prevBounds = WindowState == FormWindowState.Normal ? Bounds : RestoreBounds;
            WindowState = FormWindowState.Normal;        // сначала «обычное» окно, потом убираем рамку
            FormBorderStyle = FormBorderStyle.None;
            Bounds = Screen.FromControl(this).Bounds;
        }
        else
        {
            WindowState = FormWindowState.Normal;
            FormBorderStyle = FormBorderStyle.Sizable;
            Bounds = prevBounds;
        }
        fullscreen = on;
        ResumeLayout();
        // Развёрнутое окно восстанавливаем отдельным шагом, когда рамка уже применена: иначе Windows иногда
        // кладёт его поверх/под панель задач, и низ страницы (с Иннокентием) оказывается за ней (1.5)
        if (!on && prevState == FormWindowState.Maximized)
            BeginInvoke(new Action(() => { WindowState = FormWindowState.Maximized; PostFullscreen(false); }));
        PostFullscreen(on);
    }

    void PostFullscreen(bool on)
    {
        web.CoreWebView2?.PostWebMessageAsJson($"{{\"type\":\"fullscreen\",\"value\":{(on ? "true" : "false")}}}");
    }

    static void OpenExternal(string url)
    {
        if (string.IsNullOrEmpty(url)) return;
        if (!(url.StartsWith("https://") || url.StartsWith("http://") || url.StartsWith("mailto:") || url.StartsWith("tg://"))) return;
        try { Process.Start(new ProcessStartInfo(url) { UseShellExecute = true }); } catch { }
    }

    string FindWebRoot()
    {
        var baseDir = AppContext.BaseDirectory;
        foreach (var candidate in new[] { Path.Combine(baseDir, "web"), Path.Combine(baseDir, "..", "web") })
            if (File.Exists(Path.Combine(candidate, "index.html"))) return Path.GetFullPath(candidate);
        MessageBox.Show(language == "en" ? "The web folder containing the interface could not be found." : "Не найдена папка web с файлами интерфейса.", "Spectrum", MessageBoxButtons.OK, MessageBoxIcon.Error);
        Environment.Exit(1);
        return null;
    }
}
