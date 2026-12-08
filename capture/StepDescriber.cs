using System.Linq;

namespace BetterSteps.Capture;

internal static class StepDescriber
{
    internal static string Describe(string action, TargetInfo? target, WindowInfo? window)
    {
        // When UIA resolves no better than the frame itself it just echoes the
        // window title back, giving "Dragged X in X". Drop it and keep the "in X".
        if (target is not null && window is not null
            && (target.ControlType is "Window" or "Pane" or "TitleBar"
                || string.Equals(target.Name, window.Title, StringComparison.Ordinal)))
        {
            target = null;
        }

        var verb = action switch
        {
            "leftClick"   => "Angeklickt:",
            "rightClick"  => "Rechtsklick:",
            "doubleClick" => "Doppelklick:",
            "drag"        => "Gezogen:",
            _             => "Bedient:",
        };

        var what = DescribeTarget(target);
        var where = window is not null && !string.IsNullOrWhiteSpace(window.Title)
            ? $" in \"{window.Title}\""
            : "";

        return what is null ? $"{verb}{where}" : $"{verb} {what}{where}";
    }

    /// <summary>Adds field and window context to an already-formed key phrase.</summary>
    internal static string DescribeKey(string phrase, TargetInfo? target, WindowInfo? window)
    {
        var field = target is not null
                    && target.ControlType is not ("Window" or "Pane" or "TitleBar")
                    && !string.IsNullOrWhiteSpace(target.Name)
                    && !string.Equals(target.Name, window?.Title, StringComparison.Ordinal)
            ? $" in das Feld \"{target.Name}\""
            : "";

        var where = window is not null && !string.IsNullOrWhiteSpace(window.Title)
            ? $" in \"{window.Title}\""
            : "";

        // "Pressed Enter into the X field" reads wrong; only typing goes *into*.
        if (!phrase.StartsWith("Eingegeben:", StringComparison.Ordinal)) field = "";

        return $"{phrase}{field}{where}";
    }

    internal static string KeyLabel(string label) =>
        string.Join("+", label.Split('+').Select(part => part switch
        {
            "Ctrl" => "Strg", "Shift" => "Umschalt", "Win" => "Windows",
            "Backspace" => "Rücktaste", "Enter" => "Eingabetaste",
            "Tab" => "Tabulator", "Esc" => "Esc",
            "Page Up" => "Bild auf", "Page Down" => "Bild ab",
            "End" => "Ende", "Home" => "Pos1", "Insert" => "Einfg",
            "Delete" => "Entf", "Left" => "Pfeil links", "Right" => "Pfeil rechts",
            "Up" => "Pfeil hoch", "Down" => "Pfeil runter",
            _ => part,
        }));
    
    private static string? DescribeTarget(TargetInfo? t)
    {
        if (t is null) return null;

        var noun = t.ControlType switch
        {
            "Button"      => "Schaltfläche",
            "Edit"        => "Textfeld",
            "CheckBox"    => "Kontrollkästchen",
            "RadioButton" => "Optionsfeld",
            "ComboBox"    => "Auswahlliste",
            "MenuItem"    => "Menüeintrag",
            "TabItem"     => "Registerkarte",
            "Hyperlink"   => "Link",
            "ListItem"    => "Listeneintrag",
            "TreeItem"    => "Baumeintrag",
            _             => null,
        };

        if (!string.IsNullOrWhiteSpace(t.Name))
            return noun is null ? $"\"{t.Name}\"" : $"{noun} \"{t.Name}\"";

        return noun is null ? null : $"{noun}";
    }
}
