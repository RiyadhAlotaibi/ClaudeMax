---
id: auto-linux-xdotool
title: Linux desktop automation with xdotool and ydotool
category: automation
tags: [linux, xdotool, ydotool, wtype, x11, wayland]
summary: Automate Linux desktop windows, keys and mouse with xdotool on X11 and ydotool or wtype on Wayland, with focus checks before typing.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Linux desktop automation with xdotool and ydotool

**Use when:** a Linux GUI app has no CLI or API and a short keyboard or window sequence is needed.

## Quick start: check the session first
```bash
echo $XDG_SESSION_TYPE        # x11 or wayland
```

## X11 with xdotool
```bash
sudo apt install xdotool wmctrl         # (ask first)
xdotool getactivewindow getwindowname   # what is focused now
xdotool search --name "Mozilla Firefox" | head -1          # window id
WID=$(xdotool search --onlyvisible --name "Firefox" | head -1)
xdotool windowactivate --sync "$WID" key --clearmodifiers ctrl+l
xdotool type --delay 40 "https://github.com" && xdotool key Return
xdotool mousemove 500 300 click 1       # left click at 500,300
xdotool getmouselocation                # find coordinates
```

## Wayland
```bash
sudo apt install ydotool wtype          # (ask first); ydotool needs the ydotoold service
wtype "hello from ClaudeMax"            # type text (wlroots compositors like Sway, Hyprland)
wtype -M ctrl -k l -m ctrl              # Ctrl+L
ydotool key 29:1 38:1 38:0 29:0         # Ctrl+L by Linux key codes (KEY_LEFTCTRL=29, KEY_L=38)
```
GNOME on Wayland blocks synthetic input for security; prefer app CLIs, D-Bus (`gdbus`), or browser automation there.

## Safe typing wrapper
```bash
type_into() {  # usage: type_into "Window title part" "text"
  local wid; wid=$(xdotool search --onlyvisible --name "$1" | head -1) || return 1
  xdotool windowactivate --sync "$wid"
  [[ "$(xdotool getactivewindow getwindowname)" == *"$1"* ]] || { echo "focus lost, aborting"; return 1; }
  xdotool type --delay 30 -- "$2"
}
```

## Core moves
- `--sync` waits for the window to be active before the next command; use it instead of `sleep`.
- `--clearmodifiers` avoids stuck Shift or Ctrl from the user's own hands on the keyboard.
- `xdotool type` handles Unicode, including Arabic, on most X11 setups; test with a short string first.
- Window geometry: `xdotool getactivewindow getwindowgeometry`; move with `windowmove` and `windowsize`.
- Prefer real interfaces when they exist: `xdg-open`, `gsettings`, `dbus-send`, `playerctl` for media.

## Pitfalls
- Typing into the wrong window. Always verify the active window title right before typing (see the wrapper).
- Never type passwords or secrets with these tools; they also land in shell history if written inline.
- Coordinates change with resolution and scaling. Anchor clicks to window-relative positions or keyboard shortcuts.

## Done when
- [ ] The session type was checked and the right tool used.
- [ ] Focus is verified before every typing step.
- [ ] The sequence runs end to end twice without manual help.
