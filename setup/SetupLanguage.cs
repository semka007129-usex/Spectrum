using System;
using System.Drawing;
using System.Globalization;
using System.IO;
using System.Windows.Forms;

namespace SpectrumSetup;

static class SetupLanguage
{
    static string code = SystemDefault;

    static string SystemDefault => CultureInfo.CurrentUICulture.TwoLetterISOLanguageName == "ru" ? "ru" : "en";

    public static string T(string russian, string english) => code == "en" ? english : russian;

    static string PathName => Path.Combine(Installer.DataDir, "language.txt");

    public static void Load()
    {
        try
        {
            var saved = File.ReadAllText(PathName).Trim();
            if (saved == "en" || saved == "ru") code = saved;
        }
        catch (IOException) { }
        catch (UnauthorizedAccessException) { }
    }

    public static void Save()
    {
        Directory.CreateDirectory(Installer.DataDir);
        File.WriteAllText(PathName, code);
    }

#if SETUP
    public static bool Choose()
    {
        using var dialog = new Form
        {
            Text = "Spectrum Setup",
            ClientSize = new Size(320, 138),
            AutoScaleMode = AutoScaleMode.Font,
            Font = SystemFonts.MessageBoxFont,
            FormBorderStyle = FormBorderStyle.FixedDialog,
            StartPosition = FormStartPosition.CenterScreen,
            MaximizeBox = false,
            MinimizeBox = false,
            ShowIcon = false
        };

        var prompt = new Label
        {
            Text = "Язык установки / Setup language",
            AutoSize = true,
            Location = new Point(18, 18)
        };
        var languages = new ComboBox
        {
            AccessibleName = prompt.Text,
            Bounds = new Rectangle(18, 44, 284, 28),
            DropDownStyle = ComboBoxStyle.DropDownList
        };
        languages.Items.AddRange(new[] { "Русский", "English" });
        languages.SelectedIndex = code == "en" ? 1 : 0;
        var accept = new Button
        {
            Text = "OK",
            Bounds = new Rectangle(218, 91, 84, 29),
            DialogResult = DialogResult.OK
        };
        dialog.Controls.AddRange(new Control[] { prompt, languages, accept });
        dialog.AcceptButton = accept;
        dialog.ActiveControl = languages;
        if (dialog.ShowDialog() != DialogResult.OK) return false;

        code = languages.SelectedIndex == 1 ? "en" : "ru";
        return true;
    }
#endif
}
