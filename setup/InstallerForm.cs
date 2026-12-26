#if SETUP
using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;

using static SpectrumSetup.SetupLanguage;

namespace SpectrumSetup;

/// <summary>Мастер установки: приветствие → лицензия → параметры → установка → готово.</summary>
class InstallerForm : WizardWindow
{
    readonly (string dir, string version) existing = Installer.Existing();
    string dir;
    bool accepted, desktop = true, startMenu = true, launch = true, installing, finished;
    readonly Task<long> payloadSize;
    long Need => payloadSize.IsCompleted ? payloadSize.Result : -1;

    public InstallerForm()
    {
        WindowTitle = T("Установка Spectrum ", "Spectrum Setup ") + Program.Version;
        Text = WindowTitle;
        Steps = new[] { T("Добро пожаловать", "Welcome"), T("Лицензия", "License"), T("Параметры", "Options"), T("Установка", "Installation"), T("Готово", "Done") };
        dir = existing.dir ?? Installer.DefaultDir;
        BtnBack.Click += (_, _) => { if (StepIndex > 0 && StepIndex < 3) Show(StepIndex - 1); };
        BtnNext.Click += (_, _) => Next();
        payloadSize = Task.Run(() => { try { return Installer.PayloadSize(); } catch { return 0L; } });
        Show(0);
    }

    /// <summary>Сравнение установленной версии с версией установщика: &lt;0 — установлена старая (обновление), 0 — та же, &gt;0 — новее.</summary>
    static int Compare(string installed) =>
        Version.TryParse(installed, out var a) && Version.TryParse(Program.Version, out var b) ? a.CompareTo(b) : -1;

    void Show(int i)
    {
        SetStep(i);
        Page();
        BtnBack.Visible = i is 1 or 2;
        BtnNext.Enabled = true;
        BtnNext.Danger = false;
        switch (i)
        {
            case 0: Welcome(); break;
            case 1: License(); break;
            case 2: Settings(); break;
            case 3: Progress(); break;
        }
        EndPage();
    }

    void Next()
    {
        switch (StepIndex)
        {
            case 0: Show(1); break;
            case 1: if (accepted) Show(2); break;
            case 2: StartInstall(); break;
            case 4: Finish(); break;
            default: if (finished) Close(); break;
        }
    }

    /* ---------- 1. Приветствие ---------- */
    void Welcome()
    {
        Title(T("Добро пожаловать!", "Welcome!"));
        Para(T("Если Spectrum уже установлен, рекомендуем установить новую версию поверх старой в ту же папку. Удалять программу не нужно. Имя и учебный прогресс сохранятся.", "If you already have Spectrum, we recommend installing this update over the previous version in the same folder. No need to uninstall. Your name and progress will be kept."));
        var card = Add(new SCard(), Theme.D(206), 14);
        string[][] items =
        {
            new[] { T("Вся школьная программа и не только", "School subjects and more"), T("уроки по предметам, контрольные, тренажёры и подготовка к экзаменам", "Lessons, tests, practice activities, and exam preparation") },
            new[] { T("Анимации, схемы, карты и опыты", "Animations, diagrams, maps, and experiments"), T("всё можно трогать руками: перетаскивать, собирать, проверять", "Drag, assemble, and explore interactive activities") },
            new[] { T("Иннокентий — твой проводник", "Meet Innokenty, your guide"), T("расскажет о программе и поделится интересными фактами", "Get to know the app and discover interesting facts") },
            new[] { T("Работает без интернета", "Works offline"), T("прогресс сохраняется на этом компьютере", "Your progress is saved on this computer") },
        };
        int y = Theme.D(16);
        for (int k = 0; k < items.Length; k++)
        {
            var dot = new Dot(Theme.Rainbow[k * 2 % Theme.Rainbow.Length]) { Left = Theme.D(18), Top = y + Theme.D(5), Size = new Size(Theme.D(12), Theme.D(12)) };
            var t = new SText(items[k][0], Theme.F("Manrope ExtraBold", 10.5f), Theme.Ink) { Left = Theme.D(42), Top = y, Width = card.Width - Theme.D(60) };
            var d = new SText(items[k][1], Theme.F("Manrope", 9.5f), Theme.Muted) { Left = Theme.D(42), Top = y + Theme.D(20), Width = card.Width - Theme.D(60) };
            card.Controls.AddRange(new Control[] { dot, t, d }); t.Fit(); d.Fit();
            y += Theme.D(46);
        }
        if (existing.dir != null)
            Para(Compare(existing.version) == 0
                ? T($"Spectrum {Program.Version} уже установлен. Программа будет переустановлена — твой прогресс и имя сохранятся.", $"Spectrum {Program.Version} is already installed. Setup will reinstall it and keep your progress and name.")
                : Compare(existing.version) < 0
                ? T($"На компьютере установлена версия {existing.version}. Она будет обновлена до {Program.Version} — удалять старую не нужно, прогресс и имя сохранятся.", $"Setup will update version {existing.version} to {Program.Version} and keep your progress and name.")
                : T($"На компьютере установлена более новая версия {existing.version}. Она будет заменена версией {Program.Version}; прогресс и имя сохранятся.", $"Setup will replace the newer version {existing.version} with {Program.Version} and keep your progress and name."), Theme.Accent, 10f);
        else
            Para(T("Установка займёт около минуты. Права администратора не нужны.", "Setup takes about a minute. Administrator rights are unnecessary."), Theme.Muted, 9.5f);
        BtnNext.Text = T("Далее", "Next");
    }

    /* ---------- 2. Лицензия ---------- */
    void License()
    {
        Title(T("Лицензионное соглашение", "License Agreement"));
        Para(T("Прочитай условия использования программы. Чтобы продолжить, нужно их принять.", "Read and accept the terms before continuing."), Theme.Muted, 10f);
        var card = Add(new SCard(), Theme.D(250), 12);
        var box = new RichTextBox
        {
            ReadOnly = true, BorderStyle = BorderStyle.None, BackColor = Theme.Card, ForeColor = Theme.Ink2,
            Font = new Font("Segoe UI", 9.5f), ScrollBars = RichTextBoxScrollBars.Vertical, DetectUrls = false, TabStop = false,
            Bounds = new Rectangle(Theme.D(16), Theme.D(12), card.Width - Theme.D(26), card.Height - Theme.D(24)),
        };
        using (var s = Res.Open(T("license.txt", "license.en.txt"))) using (var r = new StreamReader(s)) box.Text = Unwrap(r.ReadToEnd());
        card.Controls.Add(box);
        var chk = Add(new SCheck(T("Я принимаю условия лицензионного соглашения", "I accept the terms of the license agreement"), accepted), Theme.D(30));
        chk.CheckedChanged += (_, _) => { accepted = chk.Checked; BtnNext.Enabled = accepted; };
        BtnNext.Enabled = accepted;
        BtnNext.Text = T("Далее", "Next");
    }

    /// <summary>В LICENSE.txt строки перенесены вручную; продолжения (строки с отступом) склеиваются, чтобы текст переносился по ширине окна.</summary>
    static string Unwrap(string text)
    {
        var lines = new System.Collections.Generic.List<string>();
        foreach (var raw in text.Replace("\r\n", "\n").Split('\n'))
        {
            var line = raw.TrimEnd();
            if (line.Length > 0 && char.IsWhiteSpace(line[0]) && lines.Count > 0 && lines[lines.Count - 1].Length > 0)
                lines[lines.Count - 1] += " " + line.Trim();
            else lines.Add(line);
        }
        return string.Join("\r\n", lines);
    }

    /* ---------- 3. Параметры ---------- */
    TextBox pathBox; SText spaceInfo, pathError;
    void Settings()
    {
        Title(T("Параметры установки", "Installation Options"));
        Para(T("Папка установки", "Installation folder"), Theme.Ink, 10.5f).Font = Theme.F("Manrope ExtraBold", 10.5f);
        var card = Add(new SCard(), Theme.D(50), 6);
        pathBox = new TextBox
        {
            BorderStyle = BorderStyle.None, BackColor = Theme.Card, ForeColor = Theme.Ink, Font = new Font("Segoe UI", 10.5f), Text = dir,
            Bounds = new Rectangle(Theme.D(16), Theme.D(14), card.Width - Theme.D(150), Theme.D(24)),
        };
        pathBox.TextChanged += (_, _) => { dir = pathBox.Text.Trim(); UpdateSpace(); };
        pathBox.KeyDown += (_, e) => { if (e.Control && e.KeyCode == Keys.A) { pathBox.SelectAll(); e.SuppressKeyPress = true; } };
        bool selectOnClick = true;   // первый щелчок выделяет весь путь — его можно сразу заменить
        pathBox.MouseUp += (_, _) => { if (selectOnClick) { pathBox.SelectAll(); selectOnClick = false; } };
        pathBox.Leave += (_, _) => selectOnClick = true;
        var browse = new SButton(T("Обзор…", "Browse…")) { Size = new Size(Theme.D(110), Theme.D(36)) };
        browse.Location = new Point(card.Width - browse.Width - Theme.D(8), Theme.D(7));
        browse.Click += (_, _) => Browse();
        card.Controls.Add(pathBox); card.Controls.Add(browse);
        spaceInfo = Para(T("Потребуется: считаю…", "Required space: calculating…"), Theme.Muted, 9.5f);   // текст сразу — чтобы высота строки была верной
        pathError = Para(" ", Theme.Bad, 9.5f);
        py = pathError.Top + Theme.D(44);   // место под сообщение об ошибке в две строки
        var c1 = Add(new SCheck(T("Создать ярлык на рабочем столе", "Create a desktop shortcut"), desktop), Theme.D(30), 6);
        c1.CheckedChanged += (_, _) => desktop = c1.Checked;
        var c2 = Add(new SCheck(T("Добавить Spectrum в меню «Пуск»", "Add Spectrum to the Start menu"), startMenu), Theme.D(30), 6);
        c2.CheckedChanged += (_, _) => startMenu = c2.Checked;
        var c3 = Add(new SCheck(T("Запустить Spectrum после установки", "Launch Spectrum after setup"), launch), Theme.D(30), 6);
        c3.CheckedChanged += (_, _) => launch = c3.Checked;
        Para(T("Прогресс уроков и имя хранятся отдельно — в папке %APPDATA%\\Spectrum — и не пропадут при обновлении программы.", "Your progress and name are kept in %APPDATA%\\Spectrum and preserved during updates."), Theme.Muted, 9f).Top += Theme.D(6);
        BtnNext.Text = existing.dir != null ? T("Обновить", "Update") : T("Установить", "Install");
        bool pendingSize = Need < 0;
        UpdateSpace();
        if (!pendingSize) return;
        BtnNext.Enabled = false;
        var current = spaceInfo;
        var t = new Timer { Interval = 300 };
        t.Tick += (_, _) => {
            if (StepIndex == 2 && current == spaceInfo && !current.IsDisposed) {
                if (Need < 0) return;
                UpdateSpace();
                BtnNext.Enabled = true;
            }
            t.Stop(); t.Dispose();
        };
        t.Start();
    }
    void UpdateSpace()
    {
        if (spaceInfo == null || spaceInfo.IsDisposed) return;
        var need = Need;
        var free = Installer.FreeSpace(dir);
        var needed = need < 0 ? T("считаю…", "calculating…") : need == 0 ? "—" : Installer.Mb(need + Installer.Reserve);
        spaceInfo.Text = T($"Потребуется: {needed}   ·   Свободно на диске: {Installer.Mb(free)}",
            $"Required space: {needed}   ·   Free disk space: {Installer.Mb(free)}");
        pathError.Text = " ";
    }
    void Browse()
    {
        using var dlg = new FolderBrowserDialog { Description = T("Выберите папку, в которую будет установлен Spectrum (внутри будет создана папка «Spectrum»)", "Choose the parent folder. Setup will create a Spectrum folder inside it."), SelectedPath = Directory.Exists(dir) ? dir : Path.GetDirectoryName(dir), ShowNewFolderButton = true };
        if (dlg.ShowDialog(this) != DialogResult.OK) return;
        var p = dlg.SelectedPath;
        if (!Path.GetFileName(p.TrimEnd('\\')).Equals("Spectrum", StringComparison.OrdinalIgnoreCase)) p = Path.Combine(p, "Spectrum");
        pathBox.Text = p;
    }

    /* ---------- 4. Установка ---------- */
    SText status; SProgress bar;
    void StartInstall()
    {
        var need = Need;
        if (need < 0) return;
        if (need == 0) {
            pathError.Text = T("Не удалось прочитать архив программы. Скачайте установщик ещё раз.", "Cannot read the application archive. Download the installer again.");
            pathError.Fit();
            return;
        }
        var err = Installer.CheckDir(dir);
        if (err != null) { pathError.Text = err; pathError.Fit(); return; }
        if (Installer.FreeSpace(dir) is long free && free >= 0 && free < need + Installer.Reserve) { pathError.Text = T("На диске не хватает места. Освободите место или выберите другой диск.", "There is not enough disk space. Free some space or choose another drive."); pathError.Fit(); return; }
        if (Installer.Running().Length > 0 &&
            MessageBox.Show(this, T("Spectrum сейчас открыт. Закрыть его, чтобы продолжить установку? Прогресс сохранён.", "Spectrum is open. Close it and continue setup? Your progress is saved."), T("Установка Spectrum", "Spectrum Setup"), MessageBoxButtons.OKCancel, MessageBoxIcon.Information) != DialogResult.OK) return;
        Show(3);
    }
    void Progress()
    {
        Title(existing.dir != null ? T("Обновление…", "Updating…") : T("Установка…", "Installing…"));
        Para(T("Пожалуйста, подожди — копирую уроки, картинки, музыку и видео.", "Please wait while Setup copies lessons, images, music, and videos."), Theme.Muted, 10f);
        py += Theme.D(30);
        bar = Add(new SProgress(), Theme.D(14), 14);
        status = Para(T("Подготовка…", "Preparing…"), Theme.Ink2, 9.5f);
        BtnNext.Enabled = false; BtnNext.Text = T("Далее", "Next");
        installing = true; CanClose = false; Invalidate();
        var o = new Installer.Options { Dir = Path.GetFullPath(dir), Desktop = desktop, StartMenu = startMenu };
        Task.Run(() =>
        {
            try
            {
                Installer.Install(o, (v, s) => BeginInvoke(new Action(() => { bar.Value = v; status.Text = s; })));
                BeginInvoke(new Action(Done));
            }
            catch (Exception e) { BeginInvoke(new Action(() => Failed(e.Message))); }
        });
    }
    void Failed(string msg)
    {
        installing = false; CanClose = true; finished = true; Invalidate();
        status.Color = Theme.Bad; status.Text = T("Установка не завершена: ", "Setup did not complete: ") + msg; status.Fit();
        BtnNext.Enabled = true; BtnNext.Text = T("Закрыть", "Close");
    }

    /* ---------- 5. Готово ---------- */
    void Done()
    {
        installing = false; CanClose = true; finished = true;
        SetStep(4); Page();
        BtnBack.Visible = false;
        Title(T("Готово!", "Done!"));
        Para($"Spectrum {Program.Version} {(existing.dir == null ? T("установлен", "installed") : Compare(existing.version) == 0 ? T("переустановлен", "reinstalled") : T("обновлён", "updated"))}. " +
             (desktop ? T("Ярлык с планетой — на рабочем столе", "The planet shortcut is on your desktop") + (startMenu ? T(" и в меню «Пуск».", " and in the Start menu.") : ".") : startMenu ? T("Spectrum есть в меню «Пуск».", "You can find Spectrum in the Start menu.") : T("Программа лежит в папке ", "Spectrum is installed in ") + dir + "."));
        Para(existing.dir == null
            ? T("При первом запуске тебя встретит Иннокентий: он покажет, что есть в программе, и спросит, как тебя зовут.", "On your first visit, Innokenty will show you around and ask your name.")
            : T("Весь твой прогресс на месте — можно продолжать с того же места. Иннокентий уже ждёт!", "Your progress is saved. You can pick up where you left off. Innokenty is waiting!"), Theme.Muted, 10f);
        py += Theme.D(8);
        var c = Add(new SCheck(T("Запустить Spectrum", "Launch Spectrum"), launch), Theme.D(30), 8);
        c.CheckedChanged += (_, _) => launch = c.Checked;
        var link = new LinkLabel { Text = T("Открыть папку программы", "Open installation folder"), AutoSize = true, Font = new Font("Segoe UI", 9.5f), LinkColor = Theme.Accent, Location = new Point(0, py + Theme.D(6)) };
        link.LinkClicked += (_, _) => { try { Process.Start("explorer.exe", "\"" + dir + "\""); } catch { } };
        Content.Controls.Add(link);
        Para(T("Удалить программу можно в «Параметры → Приложения» или файлом uninstall.exe в папке программы.", "To remove Spectrum, use Settings → Apps or run uninstall.exe from the installation folder."), Theme.Muted, 9f).Top = py + Theme.D(40);
        EndPage();
        BtnNext.Enabled = true; BtnNext.Text = T("Завершить", "Finish");
    }
    void Finish()
    {
        if (launch)
            try { Process.Start(new ProcessStartInfo(Path.Combine(Path.GetFullPath(dir), Installer.Exe)) { WorkingDirectory = Path.GetFullPath(dir), UseShellExecute = true }); } catch { }
        Close();
    }

    protected override void OnFormClosing(FormClosingEventArgs e)
    {
        if (installing) { e.Cancel = true; return; }
        if (!finished && StepIndex < 3 && e.CloseReason == CloseReason.UserClosing &&
            MessageBox.Show(this, T("Прервать установку Spectrum?", "Cancel Spectrum Setup?"), T("Установка Spectrum", "Spectrum Setup"), MessageBoxButtons.YesNo, MessageBoxIcon.Question) != DialogResult.Yes)
            e.Cancel = true;
        base.OnFormClosing(e);
    }
}

/// <summary>Цветная точка в списке возможностей.</summary>
class Dot : Control
{
    readonly Color color;
    public Dot(Color c) { color = c; SetStyle(ControlStyles.SupportsTransparentBackColor | ControlStyles.UserPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.AllPaintingInWmPaint, true); BackColor = Color.Transparent; }
    protected override void OnPaint(PaintEventArgs e) { Theme.Smooth(e.Graphics); using var b = new SolidBrush(color); e.Graphics.FillEllipse(b, 0, 0, Width - 1, Height - 1); }
}
#endif
