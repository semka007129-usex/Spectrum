using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.Drawing.Text;
using System.IO;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Windows.Forms;

using static SpectrumSetup.SetupLanguage;

namespace SpectrumSetup;

/// <summary>Цвета, шрифты и размеры — как в самой программе (web/css/style.css).</summary>
static class Theme
{
    public static readonly Color Paper = Color.FromArgb(250, 248, 243);
    public static readonly Color Card = Color.White;
    public static readonly Color Ink = Color.FromArgb(30, 34, 48);
    public static readonly Color Ink2 = Color.FromArgb(74, 79, 92);
    public static readonly Color Muted = Color.FromArgb(115, 119, 133);
    public static readonly Color Line = Color.FromArgb(228, 224, 214);
    public static readonly Color Accent = Color.FromArgb(76, 95, 213);
    public static readonly Color AccentSoft = Color.FromArgb(233, 236, 255);
    public static readonly Color Ok = Color.FromArgb(47, 158, 68);
    public static readonly Color Bad = Color.FromArgb(224, 49, 49);
    public static readonly Color[] Rainbow =
    {
        Color.FromArgb(240, 62, 62), Color.FromArgb(253, 126, 20), Color.FromArgb(250, 176, 5), Color.FromArgb(64, 192, 87),
        Color.FromArgb(21, 170, 191), Color.FromArgb(76, 110, 245), Color.FromArgb(121, 80, 242),
    };

    static PrivateFontCollection fonts;
    public static float Scale = 1f;
    public static int D(float v) => (int)Math.Round(v * Scale);

    public static void Init()
    {
        using (var g = Graphics.FromHwnd(IntPtr.Zero)) Scale = g.DpiX / 96f;
        fonts = new PrivateFontCollection();
        foreach (var name in new[] { "Manrope.ttf", "Lora.ttf" })
        {
            try
            {
                var data = Res.Bytes(name);
                var ptr = Marshal.AllocCoTaskMem(data.Length);
                Marshal.Copy(data, 0, ptr, data.Length);
                fonts.AddMemoryFont(ptr, data.Length);
            }
            catch { }
        }
    }

    static FontFamily Family(string name)
    {
        foreach (var f in fonts?.Families ?? new FontFamily[0]) if (f.Name == name) return f;
        return null;
    }
    /// <summary>Шрифт программы: "Manrope", "Manrope SemiBold", "Manrope ExtraBold", "Lora" …; если не загрузился — Segoe UI.</summary>
    public static Font F(string family, float pt, FontStyle style = FontStyle.Regular)
    {
        var fam = Family(family);
        return fam != null ? new Font(fam, pt, style) : new Font("Segoe UI", pt, style);
    }

    /* Текст рисуется через GDI+: только он видит шрифты из PrivateFontCollection (TextRenderer подменил бы их системным) */
    static StringFormat Fmt(TextFormatFlags f)
    {
        var sf = new StringFormat(StringFormat.GenericTypographic) { Trimming = StringTrimming.Word };
        sf.FormatFlags |= StringFormatFlags.MeasureTrailingSpaces;
        if ((f & TextFormatFlags.WordBreak) == 0) sf.FormatFlags |= StringFormatFlags.NoWrap;
        if ((f & TextFormatFlags.HorizontalCenter) != 0) sf.Alignment = StringAlignment.Center;
        if ((f & TextFormatFlags.VerticalCenter) != 0) sf.LineAlignment = StringAlignment.Center;
        return sf;
    }
    public static void Draw(Graphics g, string text, Font font, Rectangle r, Color c, TextFormatFlags f)
    {
        g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
        using var b = new SolidBrush(c); using var sf = Fmt(f);
        g.DrawString(text, font, b, r, sf);
    }
    public static void Draw(Graphics g, string text, Font font, Point p, Color c, TextFormatFlags f)
    {
        g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
        using var b = new SolidBrush(c); using var sf = Fmt(f);
        g.DrawString(text, font, b, p, sf);
    }
    public static Size Measure(string text, Font font, int width)
    {
        using var bmp = new Bitmap(1, 1); using var g = Graphics.FromImage(bmp);
        g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
        using var sf = Fmt(TextFormatFlags.WordBreak);
        var sz = g.MeasureString(text, font, width, sf);
        return new Size((int)Math.Ceiling(sz.Width), (int)Math.Ceiling(sz.Height));
    }

    public static GraphicsPath Round(RectangleF r, float rad)
    {
        var p = new GraphicsPath();
        float d = rad * 2;
        if (rad <= 0) { p.AddRectangle(r); return p; }
        p.AddArc(r.X, r.Y, d, d, 180, 90);
        p.AddArc(r.Right - d, r.Y, d, d, 270, 90);
        p.AddArc(r.Right - d, r.Bottom - d, d, d, 0, 90);
        p.AddArc(r.X, r.Bottom - d, d, d, 90, 90);
        p.CloseFigure();
        return p;
    }
    public static void Smooth(Graphics g)
    {
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.TextRenderingHint = TextRenderingHint.AntiAliasGridFit;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        g.InterpolationMode = InterpolationMode.HighQualityBicubic;
    }
    public static LinearGradientBrush RainbowBrush(RectangleF r)
    {
        var b = new LinearGradientBrush(new RectangleF(r.X - 1, r.Y, r.Width + 2, Math.Max(1, r.Height)), Color.Red, Color.Blue, LinearGradientMode.Horizontal);
        var blend = new ColorBlend { Colors = Rainbow, Positions = new float[Rainbow.Length] };
        for (int i = 0; i < Rainbow.Length; i++) blend.Positions[i] = i / (float)(Rainbow.Length - 1);
        b.InterpolationColors = blend;
        return b;
    }
}

/// <summary>Встроенные ресурсы сборки (шрифты, логотип, лицензия, архив программы).</summary>
static class Res
{
    public static Stream Open(string name) => Assembly.GetExecutingAssembly().GetManifestResourceStream(name);
    public static bool Has(string name) => Assembly.GetExecutingAssembly().GetManifestResourceInfo(name) != null;
    public static byte[] Bytes(string name)
    {
        using var s = Open(name);
        if (s == null) return new byte[0];
        using var m = new MemoryStream();
        s.CopyTo(m);
        return m.ToArray();
    }
    static Image logo;
    public static Image Logo => logo ??= Has("logo.png") ? Image.FromStream(new MemoryStream(Bytes("logo.png"))) : null;
}

/* ===================== Элементы управления ===================== */

/// <summary>Кнопка в стиле программы: обычная (с рамкой) или главная (тёмная).</summary>
class SButton : Control
{
    public bool Primary, Danger;
    bool hover, down;
    public SButton(string text, bool primary = false)
    {
        Text = text; Primary = primary;
        SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.UserPaint | ControlStyles.ResizeRedraw | ControlStyles.SupportsTransparentBackColor, true);
        Cursor = Cursors.Hand; Font = Theme.F("Manrope SemiBold", 10.5f);
        Size = new Size(Theme.D(132), Theme.D(42));
        BackColor = Color.Transparent;
    }
    protected override void OnMouseEnter(EventArgs e) { hover = true; Invalidate(); base.OnMouseEnter(e); }
    protected override void OnMouseLeave(EventArgs e) { hover = down = false; Invalidate(); base.OnMouseLeave(e); }
    protected override void OnMouseDown(MouseEventArgs e) { down = true; Invalidate(); base.OnMouseDown(e); }
    protected override void OnMouseUp(MouseEventArgs e) { down = false; Invalidate(); base.OnMouseUp(e); }
    protected override void OnEnabledChanged(EventArgs e) { Cursor = Enabled ? Cursors.Hand : Cursors.Default; Invalidate(); base.OnEnabledChanged(e); }
    protected override void OnTextChanged(EventArgs e) { Invalidate(); base.OnTextChanged(e); }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; Theme.Smooth(g);
        var r = new RectangleF(1, 1 + (down ? 1 : 0), Width - 3, Height - 3);
        using var path = Theme.Round(r, Theme.D(11));
        Color fill, border, text;
        if (!Enabled) { fill = Color.FromArgb(236, 233, 226); border = fill; text = Color.FromArgb(160, 163, 172); }
        else if (Danger) { fill = hover ? Color.FromArgb(201, 42, 42) : Theme.Bad; border = fill; text = Color.White; }
        else if (Primary) { fill = hover ? Theme.Accent : Theme.Ink; border = fill; text = Color.White; }
        else { fill = hover ? Theme.Paper : Theme.Card; border = Theme.Ink; text = Theme.Ink; }
        using (var b = new SolidBrush(fill)) g.FillPath(b, path);
        using (var p = new Pen(border, Theme.D(1.5f))) g.DrawPath(p, path);
        Theme.Draw(g, Text, Font, Rectangle.Round(r), text, TextFormatFlags.HorizontalCenter | TextFormatFlags.VerticalCenter | TextFormatFlags.NoPadding);
    }
}

/// <summary>Галочка: скруглённый квадрат, при выборе — синий с белой отметкой.</summary>
class SCheck : Control
{
    bool on, hover;
    public string Hint;
    public event EventHandler CheckedChanged;
    public bool Checked { get => on; set { if (on != value) { on = value; Invalidate(); CheckedChanged?.Invoke(this, EventArgs.Empty); } } }
    public SCheck(string text, bool value, string hint = null)
    {
        Text = text; on = value; Hint = hint;
        SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.UserPaint | ControlStyles.ResizeRedraw | ControlStyles.SupportsTransparentBackColor, true);
        Cursor = Cursors.Hand; BackColor = Color.Transparent;
        Font = Theme.F("Manrope SemiBold", 10.5f);
        Height = Theme.D(hint == null ? 30 : 46);
    }
    protected override void OnClick(EventArgs e) { Checked = !Checked; base.OnClick(e); }
    protected override void OnMouseEnter(EventArgs e) { hover = true; Invalidate(); base.OnMouseEnter(e); }
    protected override void OnMouseLeave(EventArgs e) { hover = false; Invalidate(); base.OnMouseLeave(e); }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; Theme.Smooth(g);
        float s = Theme.D(22), y = Theme.D(4);
        var box = new RectangleF(1, y, s, s);
        using var path = Theme.Round(box, Theme.D(6));
        using (var b = new SolidBrush(on ? Theme.Accent : Theme.Card)) g.FillPath(b, path);
        using (var p = new Pen(on ? Theme.Accent : (hover ? Theme.Accent : Theme.Ink), Theme.D(1.5f))) g.DrawPath(p, path);
        if (on)
            using (var p = new Pen(Color.White, Theme.D(2.4f)) { StartCap = LineCap.Round, EndCap = LineCap.Round, LineJoin = LineJoin.Round })
                g.DrawLines(p, new[] { new PointF(box.X + s * .26f, box.Y + s * .52f), new PointF(box.X + s * .44f, box.Y + s * .7f), new PointF(box.X + s * .76f, box.Y + s * .32f) });
        int tx = Theme.D(34);
        Theme.Draw(g, Text, Font, new Point(tx, (int)(y + s / 2 - Font.Height / 2f)), Theme.Ink, TextFormatFlags.NoPadding);
        if (Hint != null)
            using (var f = Theme.F("Manrope", 9f))
                Theme.Draw(g, Hint, f, new Point(tx, (int)(y + s / 2 + Font.Height / 2f + Theme.D(2))), Theme.Muted, TextFormatFlags.NoPadding);
    }
}

/// <summary>Абзац текста с переносом строк; высота подстраивается под ширину.</summary>
class SText : Control
{
    public Color Color = Theme.Ink2;
    public SText(string text, Font font, Color? color = null)
    {
        Text = text; Font = font; if (color.HasValue) Color = color.Value;
        SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.UserPaint | ControlStyles.ResizeRedraw | ControlStyles.SupportsTransparentBackColor, true);
        BackColor = Color.Transparent;
    }
    const TextFormatFlags Flags = TextFormatFlags.WordBreak | TextFormatFlags.NoPadding | TextFormatFlags.TextBoxControl;
    public void Fit() => Height = Theme.Measure(Text ?? "", Font, Math.Max(10, Width)).Height + 2;
    protected override void OnTextChanged(EventArgs e) { if (Width > 0) Fit(); Invalidate(); base.OnTextChanged(e); }
    protected override void OnResize(EventArgs e) { base.OnResize(e); }
    protected override void OnPaint(PaintEventArgs e)
    {
        Theme.Smooth(e.Graphics);
        Theme.Draw(e.Graphics, Text, Font, ClientRectangle, Color, Flags);
    }
}

/// <summary>Белая карточка со скруглёнными углами (как .card в программе).</summary>
class SCard : Panel
{
    public Color Border = Theme.Line;
    public SCard()
    {
        SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.UserPaint | ControlStyles.ResizeRedraw | ControlStyles.SupportsTransparentBackColor, true);
        BackColor = Color.Transparent;
    }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; Theme.Smooth(g);
        using var path = Theme.Round(new RectangleF(1, 1, Width - 3, Height - 3), Theme.D(14));
        using (var b = new SolidBrush(Theme.Card)) g.FillPath(b, path);
        using (var p = new Pen(Border, Theme.D(1.5f))) g.DrawPath(p, path);
    }
}

/// <summary>Полоса прогресса с радужной заливкой (как линия под слоганом программы).</summary>
class SProgress : Control
{
    float value;
    public float Value { get => value; set { this.value = Math.Max(0, Math.Min(1, value)); Invalidate(); } }
    public SProgress()
    {
        SetStyle(ControlStyles.AllPaintingInWmPaint | ControlStyles.OptimizedDoubleBuffer | ControlStyles.UserPaint | ControlStyles.ResizeRedraw | ControlStyles.SupportsTransparentBackColor, true);
        BackColor = Color.Transparent; Height = Theme.D(14);
    }
    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; Theme.Smooth(g);
        var r = new RectangleF(0, 0, Width - 1, Height - 1);
        using (var path = Theme.Round(r, r.Height / 2)) using (var b = new SolidBrush(Color.FromArgb(236, 233, 226))) g.FillPath(b, path);
        if (value <= 0) return;
        var fr = new RectangleF(0, 0, Math.Max(r.Height, r.Width * value), r.Height);
        using var fp = Theme.Round(fr, r.Height / 2);
        using var rb = Theme.RainbowBrush(new RectangleF(0, 0, r.Width, r.Height));
        g.FillPath(rb, fp);
    }
}

/* ===================== Окно в стиле программы ===================== */

/// <summary>
/// Окно без системной рамки: своя шапка (логотип, название, «свернуть», «закрыть»), слева — шаги мастера,
/// справа — содержимое страницы и кнопки. Тень и скруглённые углы — средствами Windows.
/// </summary>
class WizardWindow : Form
{
    [DllImport("user32.dll")] static extern bool ReleaseCapture();
    [DllImport("user32.dll")] static extern IntPtr SendMessage(IntPtr h, int msg, int w, int l);
    [DllImport("dwmapi.dll")] static extern int DwmSetWindowAttribute(IntPtr h, int attr, ref int val, int size);

    protected readonly Panel Content = new Panel();
    protected readonly SButton BtnBack = new SButton(T("Назад", "Back")), BtnNext = new SButton(T("Далее", "Next"), true);
    protected readonly Panel Footer = new Panel();
    protected string[] Steps = new string[0];
    protected int StepIndex;
    protected string WindowTitle = "Spectrum";
    protected bool CanClose = true;
    readonly Rectangle closeRect, minRect;
    int hot = 0;
    protected int TitleH => Theme.D(46);
    protected int SideW => Theme.D(236);

    public WizardWindow()
    {
        FormBorderStyle = FormBorderStyle.None;
        StartPosition = FormStartPosition.CenterScreen;
        ClientSize = new Size(Theme.D(880), Theme.D(580));
        BackColor = Theme.Paper;
        DoubleBuffered = true;
        Font = Theme.F("Manrope", 10f);
        try { Icon = Icon.ExtractAssociatedIcon(Application.ExecutablePath); } catch { }
        closeRect = new Rectangle(ClientSize.Width - Theme.D(50), 0, Theme.D(50), TitleH);
        minRect = new Rectangle(ClientSize.Width - Theme.D(100), 0, Theme.D(50), TitleH);

        Content.SetBounds(SideW + Theme.D(40), TitleH + Theme.D(28), ClientSize.Width - SideW - Theme.D(80), ClientSize.Height - TitleH - Theme.D(28) - Theme.D(86));
        Content.BackColor = Theme.Paper;
        Footer.SetBounds(SideW + 1, ClientSize.Height - Theme.D(78), ClientSize.Width - SideW - 2, Theme.D(76));
        Footer.BackColor = Theme.Paper;
        BtnNext.Location = new Point(Footer.Width - Theme.D(40) - BtnNext.Width, Theme.D(16));
        BtnBack.Location = new Point(BtnNext.Left - Theme.D(12) - BtnBack.Width, Theme.D(16));
        Footer.Controls.AddRange(new Control[] { BtnBack, BtnNext });
        Controls.Add(Content); Controls.Add(Footer);
    }

    protected override CreateParams CreateParams
    {
        get { var cp = base.CreateParams; cp.ClassStyle |= 0x20000; /* CS_DROPSHADOW */ cp.Style |= 0x20000; /* WS_MINIMIZEBOX */ return cp; }
    }
    protected override void OnHandleCreated(EventArgs e)
    {
        base.OnHandleCreated(e);
        try { int round = 2; DwmSetWindowAttribute(Handle, 33, ref round, 4); } catch { } // скруглённые углы Windows 11
    }

    protected override void OnMouseDown(MouseEventArgs e)
    {
        base.OnMouseDown(e);
        if (e.Button != MouseButtons.Left) return;
        if (closeRect.Contains(e.Location)) { if (CanClose) Close(); return; }
        if (minRect.Contains(e.Location)) { WindowState = FormWindowState.Minimized; return; }
        if (e.Y < TitleH) { ReleaseCapture(); SendMessage(Handle, 0xA1, 2, 0); }
    }
    protected override void OnMouseMove(MouseEventArgs e)
    {
        base.OnMouseMove(e);
        int h = closeRect.Contains(e.Location) ? 1 : minRect.Contains(e.Location) ? 2 : 0;
        if (h != hot) { hot = h; Invalidate(new Rectangle(minRect.X, 0, minRect.Width * 2, TitleH)); }
    }
    protected override void OnMouseLeave(EventArgs e) { base.OnMouseLeave(e); if (hot != 0) { hot = 0; Invalidate(); } }

    protected void SetStep(int i) { StepIndex = i; Invalidate(); }

    protected override void OnPaint(PaintEventArgs e)
    {
        var g = e.Graphics; Theme.Smooth(g);
        int W = ClientSize.Width, H = ClientSize.Height;
        // шапка
        using (var f = Theme.F("Manrope SemiBold", 9.5f))
        {
            if (Res.Logo != null) g.DrawImage(Res.Logo, new Rectangle(Theme.D(16), Theme.D(13), Theme.D(20), Theme.D(20)));
            Theme.Draw(g, WindowTitle, f, new Point(Theme.D(44), Theme.D(14)), Theme.Ink2, TextFormatFlags.NoPadding);
        }
        if (hot == 1 && CanClose) using (var b = new SolidBrush(Theme.Bad)) g.FillRectangle(b, closeRect);
        if (hot == 2) using (var b = new SolidBrush(Color.FromArgb(236, 233, 226))) g.FillRectangle(b, minRect);
        using (var p = new Pen(hot == 1 && CanClose ? Color.White : (CanClose ? Theme.Ink2 : Theme.Line), Theme.D(1.4f)))
        {
            int cx = closeRect.X + closeRect.Width / 2, cy = TitleH / 2, k = Theme.D(5);
            g.DrawLine(p, cx - k, cy - k, cx + k, cy + k); g.DrawLine(p, cx - k, cy + k, cx + k, cy - k);
        }
        using (var p = new Pen(Theme.Ink2, Theme.D(1.4f)))
        {
            int cx = minRect.X + minRect.Width / 2, cy = TitleH / 2;
            g.DrawLine(p, cx - Theme.D(5), cy, cx + Theme.D(5), cy);
        }
        // боковая панель
        var side = new Rectangle(0, TitleH, SideW, H - TitleH);
        using (var b = new SolidBrush(Theme.Card)) g.FillRectangle(b, side);
        using (var p = new Pen(Theme.Line)) { g.DrawLine(p, SideW, TitleH, SideW, H); g.DrawLine(p, 0, TitleH, W, TitleH); }
        int y = TitleH + Theme.D(30);
        if (Res.Logo != null) g.DrawImage(Res.Logo, new Rectangle(Theme.D(28), y, Theme.D(54), Theme.D(54)));
        using (var f = Theme.F("Manrope ExtraBold", 13f)) Theme.Draw(g, "S P E C T R U M", f, new Point(Theme.D(28), y + Theme.D(64)), Theme.Ink, TextFormatFlags.NoPadding);
        using (var f = Theme.F("Manrope", 9f)) Theme.Draw(g, T("Версия ", "Version ") + Program.Version, f, new Point(Theme.D(28), y + Theme.D(88)), Theme.Muted, TextFormatFlags.NoPadding);
        y += Theme.D(132);
        for (int i = 0; i < Steps.Length; i++)
        {
            var c = new RectangleF(Theme.D(28), y, Theme.D(26), Theme.D(26));
            bool done = i < StepIndex, cur = i == StepIndex;
            using (var b = new SolidBrush(done ? Theme.Ok : cur ? Theme.Ink : Theme.Card)) g.FillEllipse(b, c);
            using (var p = new Pen(done ? Theme.Ok : cur ? Theme.Ink : Theme.Line, Theme.D(1.5f))) g.DrawEllipse(p, c);
            if (done)
                using (var p = new Pen(Color.White, Theme.D(2.2f)) { StartCap = LineCap.Round, EndCap = LineCap.Round })
                    g.DrawLines(p, new[] { new PointF(c.X + c.Width * .28f, c.Y + c.Height * .52f), new PointF(c.X + c.Width * .45f, c.Y + c.Height * .68f), new PointF(c.X + c.Width * .74f, c.Y + c.Height * .34f) });
            else
                using (var f = Theme.F("Manrope ExtraBold", 9f))
                    Theme.Draw(g, (i + 1).ToString(), f, Rectangle.Round(c), cur ? Color.White : Theme.Muted, TextFormatFlags.HorizontalCenter | TextFormatFlags.VerticalCenter | TextFormatFlags.NoPadding);
            using (var f = Theme.F(cur ? "Manrope ExtraBold" : "Manrope SemiBold", 10f))
                Theme.Draw(g, Steps[i], f, new Point(Theme.D(66), (int)(c.Y + c.Height / 2 - f.Height / 2f)), cur ? Theme.Ink : done ? Theme.Ink2 : Theme.Muted, TextFormatFlags.NoPadding);
            if (i < Steps.Length - 1) using (var p = new Pen(Theme.Line, Theme.D(1.5f))) g.DrawLine(p, c.X + c.Width / 2, c.Bottom + Theme.D(3), c.X + c.Width / 2, c.Bottom + Theme.D(15));
            y += Theme.D(44);
        }
        // радужная линия и подпись внизу боковой панели
        var line = new RectangleF(Theme.D(28), H - Theme.D(56), Theme.D(70), Theme.D(4));
        using (var rb = Theme.RainbowBrush(line)) using (var lp = Theme.Round(line, line.Height / 2)) g.FillPath(rb, lp);
        using (var f = Theme.F("Manrope", 8.5f)) Theme.Draw(g, "© 2026 mrsemkaz", f, new Point(Theme.D(28), H - Theme.D(40)), Theme.Muted, TextFormatFlags.NoPadding);
        // рамка окна
        using (var p = new Pen(Color.FromArgb(200, 196, 186))) g.DrawRectangle(p, 0, 0, W - 1, H - 1);
    }

    /* ---------- конструктор страниц ---------- */
    protected int py;
    protected void Page() { Content.SuspendLayout(); Content.Controls.Clear(); py = 0; }
    protected void EndPage() { Content.ResumeLayout(); Content.Invalidate(); }
    protected SText Title(string text)
    {
        var t = new SText(text, Theme.F("Lora", 21f, FontStyle.Bold), Theme.Ink) { Width = Content.Width, Left = 0, Top = py };
        Content.Controls.Add(t); t.Fit(); py += t.Height + Theme.D(10); return t;
    }
    protected SText Para(string text, Color? color = null, float size = 10.5f)
    {
        var t = new SText(text, Theme.F("Manrope", size), color) { Width = Content.Width, Left = 0, Top = py };
        Content.Controls.Add(t); t.Fit(); py += t.Height + Theme.D(10); return t;
    }
    protected T Add<T>(T c, int height, int gap = 10) where T : Control
    {
        c.SetBounds(0, py, Content.Width, height);
        Content.Controls.Add(c); py += height + Theme.D(gap); return c;
    }
}
