using System;
using System.Windows.Forms;

namespace Spectrum;

static class Program
{
    /// <summary>Точка входа. Масштаб под высокое разрешение экрана задаётся в app.manifest (PerMonitorV2).</summary>
    [STAThread]
    static void Main()
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        Application.Run(new MainForm());
    }
}
