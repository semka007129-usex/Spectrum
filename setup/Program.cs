using System;
using System.Linq;
using System.Reflection;
using System.Windows.Forms;

namespace SpectrumSetup;

static class Program
{
    public static string Version
    {
        get { var v = Assembly.GetExecutingAssembly().GetName().Version; return $"{v.Major}.{v.Minor}.{v.Build}"; }
    }

    [STAThread]
    static void Main(string[] args)
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        SetupLanguage.Load();
#if SETUP
        if (!SetupLanguage.Choose()) return;
#endif
        Theme.Init();
#if UNINSTALL
        var dir = AppDomain.CurrentDomain.BaseDirectory.TrimEnd('\\');
        if (args.Any(a => a.Equals("/quiet", StringComparison.OrdinalIgnoreCase)))
        {
            if (UninstallForm.IsOurFolder(dir)) { Installer.Uninstall(dir, false, (p, s) => { }); Installer.ScheduleSelfDelete(dir); }
            return;
        }
        Application.Run(new UninstallForm(dir));
#else
        Application.Run(new InstallerForm());
#endif
    }
}
