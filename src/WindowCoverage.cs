using System;
using System.Drawing;
using System.Runtime.InteropServices;
using System.Windows.Forms;

namespace Spectrum;

// Focus alone cannot distinguish a maximized app from two windows side by side.
internal static class WindowCoverage
{
    const int ExtendedFrameBounds = 9, Cloaked = 14, ExStyle = -20;
    const int Layered = 0x80000, Transparent = 0x20;
    [StructLayout(LayoutKind.Sequential)]
    struct Rect { public int Left, Top, Right, Bottom; }
    delegate bool WindowVisitor(IntPtr hwnd, IntPtr param);
    [DllImport("user32.dll")] static extern bool EnumWindows(WindowVisitor visitor, IntPtr param);
    [DllImport("user32.dll")] static extern bool IsIconic(IntPtr hwnd);
    [DllImport("user32.dll")] static extern bool IsWindowVisible(IntPtr hwnd);
    [DllImport("user32.dll")] static extern int GetWindowLongW(IntPtr hwnd, int index);
    [DllImport("user32.dll")] static extern bool GetLayeredWindowAttributes(IntPtr hwnd, out uint key, out byte alpha, out uint flags);
    [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr hwnd, int attr, out Rect bounds, int size);
    [DllImport("dwmapi.dll")] static extern int DwmGetWindowAttribute(IntPtr hwnd, int attr, out int value, int size);

    static bool IsCloaked(IntPtr hwnd) =>
        DwmGetWindowAttribute(hwnd, Cloaked, out int value, 4) == 0 && value != 0;

    public static bool Hidden(Form form)
    {
        var target = form.Handle;
        if (!form.Visible || IsIconic(target) || IsCloaked(target)) return true;
        var client = form.RectangleToScreen(form.ClientRectangle);
        using var visible = new Region(client);
        bool covered = false;
        // Walk from front to back. Use visible frame bounds to exclude invisible
        // resize borders, and ignore overlays whose opacity we cannot establish.
        EnumWindows((hwnd, _) =>
        {
            if (hwnd == target) return false;
            if (!IsWindowVisible(hwnd) || IsIconic(hwnd)) return true;
            int style = GetWindowLongW(hwnd, ExStyle);
            if ((style & Transparent) != 0) return true;
            if ((style & Layered) != 0 &&
                (!GetLayeredWindowAttributes(hwnd, out uint key, out byte alpha, out uint flags) ||
                 flags != 2 || alpha != 255)) return true;
            if (DwmGetWindowAttribute(hwnd, ExtendedFrameBounds, out Rect r, 16) != 0) return true;
            var bounds = Rectangle.FromLTRB(r.Left, r.Top, r.Right, r.Bottom);
            if (!bounds.IntersectsWith(client) || IsCloaked(hwnd)) return true;
            visible.Exclude(bounds);
            covered = !visible.IsVisible(client);
            return !covered;
        }, IntPtr.Zero);
        return covered;
    }
}
