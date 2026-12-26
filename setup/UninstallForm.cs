#if UNINSTALL
using System;
using System.IO;
using System.Threading.Tasks;
using System.Windows.Forms;

using static SpectrumSetup.SetupLanguage;

namespace SpectrumSetup;

/// <summary>Удаление: подтверждение → удаление → готово.</summary>
class UninstallForm : WizardWindow
{
    readonly string dir;
    bool removeData, working, finished;

    /// <summary>Удалять можно только папку, созданную установщиком Spectrum (есть метка установки), и никогда — корень диска.</summary>
    public static bool IsOurFolder(string dir) =>
        !string.IsNullOrEmpty(dir) && Path.GetFullPath(dir).TrimEnd('\\').Length > 3 &&
        Installer.IsInstallation(dir);

    public UninstallForm(string dir)
    {
        this.dir = dir;
        WindowTitle = T("Удаление Spectrum", "Uninstall Spectrum"); Text = WindowTitle;
        Steps = new[] { T("Подтверждение", "Confirmation"), T("Удаление", "Uninstall"), T("Готово", "Done") };
        BtnBack.Text = T("Отмена", "Cancel");
        BtnBack.Click += (_, _) => { if (!working) Close(); };
        BtnNext.Click += (_, _) => { if (finished) Close(); else if (StepIndex == 0) Start(); };
        Confirm();
    }

    void Confirm()
    {
        SetStep(0); Page();
        Title(T("Удалить Spectrum?", "Uninstall Spectrum?"));
        if (!IsOurFolder(dir))
        {
            Para(T("Не удалось найти установленную программу в папке ", "Could not find Spectrum in ") + dir + T(". Удалите её вручную.", ". Remove it manually."), Theme.Bad);
            BtnNext.Enabled = false; EndPage(); return;
        }
        Para(T("Будут удалены программа, ярлыки на рабочем столе и в меню «Пуск», а также запись в списке установленных приложений.", "This removes Spectrum, its desktop and Start menu shortcuts, and its entry in Installed apps."));
        Para(T("Папка программы: ", "Installation folder: ") + dir, Theme.Muted, 9.5f);
        py += Theme.D(10);
        var c = Add(new SCheck(T("Удалить также мой прогресс и имя", "Also remove my progress and name"), false, T("уроки, результаты экзаменов и знакомство с Иннокентием — папка %APPDATA%\\Spectrum", "Lessons, exam results, and meeting Innokenty — %APPDATA%\\Spectrum")), Theme.D(48));
        c.CheckedChanged += (_, _) => removeData = c.Checked;
        Para(T("Если оставить прогресс, после повторной установки Spectrum всё продолжится с того же места.", "If you keep your progress, you can pick up where you left off after reinstalling."), Theme.Muted, 9f);
        BtnNext.Text = T("Удалить", "Uninstall"); BtnNext.Danger = true;
        EndPage();
    }

    void Start()
    {
        if (Installer.Running().Length > 0 &&
            MessageBox.Show(this, T("Spectrum сейчас открыт. Закрыть его и продолжить удаление?", "Spectrum is open. Close it and continue uninstalling?"), T("Удаление Spectrum", "Uninstall Spectrum"), MessageBoxButtons.OKCancel, MessageBoxIcon.Information) != DialogResult.OK) return;
        SetStep(1); Page();
        Title(T("Удаление…", "Uninstalling…"));
        py += Theme.D(20);
        var bar = Add(new SProgress(), Theme.D(14), 14);
        var status = Para(T("Подготовка…", "Preparing…"), Theme.Ink2, 9.5f);
        EndPage();
        working = true; CanClose = false; BtnNext.Enabled = false; BtnBack.Visible = false; Invalidate();
        Task.Run(() =>
        {
            try
            {
                Installer.Uninstall(dir, removeData, (v, s) => BeginInvoke(new Action(() => { bar.Value = v; status.Text = s; })));
                BeginInvoke(new Action(Done));
            }
            catch (Exception e) { BeginInvoke(new Action(() => { working = false; CanClose = true; finished = true; status.Color = Theme.Bad; status.Text = T("Ошибка: ", "Error: ") + e.Message; status.Fit(); BtnNext.Enabled = true; BtnNext.Danger = false; BtnNext.Text = T("Закрыть", "Close"); Invalidate(); })); }
        });
    }

    void Done()
    {
        working = false; CanClose = true; finished = true; removed = true;
        SetStep(2); Page();
        Title(T("Spectrum удалён", "Spectrum is uninstalled"));
        Para(removeData ? T("Программа и твой прогресс удалены с компьютера.", "Spectrum and your progress have been removed from this computer.") : T("Программа удалена. Твой прогресс сохранён — он вернётся, если установить Spectrum снова.", "Spectrum has been removed. Your progress is saved for your next installation."));
        Para(T("Спасибо, что учился вместе с нами! Иннокентий будет скучать.", "Thanks for learning with us! Innokenty will miss you."), Theme.Muted, 10f);
        EndPage();
        BtnNext.Enabled = true; BtnNext.Danger = false; BtnNext.Text = T("Закрыть", "Close");
    }

    bool removed;
    protected override void OnFormClosing(FormClosingEventArgs e)
    {
        if (working) e.Cancel = true;
        base.OnFormClosing(e);
    }
    protected override void OnFormClosed(FormClosedEventArgs e)
    {
        base.OnFormClosed(e);
        if (removed) Installer.ScheduleSelfDelete(dir);
    }
}
#endif
