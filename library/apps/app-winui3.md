---
id: app-winui3
title: WinUI 3 (Windows App SDK)
category: apps
tags: [winui3, windows-app-sdk, csharp, xaml, fluent, msix]
summary: Build modern Fluent Windows 11 desktop apps with WinUI 3, Mica backdrop, MVVM, navigation and MSIX or unpackaged deployment.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# WinUI 3 (Windows App SDK)

**Use when:** you want a native Windows 11 look (Mica, rounded corners, Fluent controls) for a new desktop app.

## Quick start
Visual Studio 2022 with the "Windows application development" workload (ask first), then the template "Blank App, Packaged (WinUI 3 in Desktop)" named `RiyadhTools`. Then:
```bash
dotnet add package CommunityToolkit.Mvvm   # (ask first)
dotnet build -p:Platform=x64
```
```xml
<!-- MainWindow.xaml -->
<Window x:Class="RiyadhTools.MainWindow" xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml">
  <Window.SystemBackdrop><MicaBackdrop /></Window.SystemBackdrop>
  <NavigationView x:Name="Nav" PaneDisplayMode="Left" IsBackButtonVisible="Collapsed" SelectionChanged="OnNav">
    <NavigationView.MenuItems>
      <NavigationViewItem Content="الرئيسية" Tag="home" Icon="Home" />
      <NavigationViewItem Content="التقارير" Tag="reports" Icon="Document" />
    </NavigationView.MenuItems>
    <Frame x:Name="ContentFrame" />
  </NavigationView>
</Window>
```
```csharp
public sealed partial class MainWindow : Window
{
    public MainWindow()
    {
        InitializeComponent();
        ExtendsContentIntoTitleBar = true;           // custom title bar area
        AppWindow.Resize(new Windows.Graphics.SizeInt32(1200, 800));
        ContentFrame.Navigate(typeof(HomePage));
    }
    private void OnNav(NavigationView sender, NavigationViewSelectionChangedEventArgs e)
    {
        var page = (e.SelectedItem as NavigationViewItem)?.Tag switch { "reports" => typeof(ReportsPage), _ => typeof(HomePage) };
        ContentFrame.Navigate(page, null, new Microsoft.UI.Xaml.Media.Animation.EntranceNavigationTransitionInfo());
    }
}
```
```xml
<!-- .csproj: unpackaged (plain exe) instead of MSIX -->
<WindowsPackageType>None</WindowsPackageType>
<WindowsAppSDKSelfContained>true</WindowsAppSDKSelfContained>
```
```bash
dotnet publish -c Release -r win-x64 -p:Platform=x64
```

## Core moves
- Use x:Bind (compiled, typed) instead of Binding; set `Mode=OneWay` explicitly for updates.
- MVVM Toolkit for view models; `DispatcherQueue.TryEnqueue` to update UI from background threads.
- Arabic: set `FlowDirection="RightToLeft"` on the root content when the UI language is Arabic; use `Segoe UI Variable` or bundle an Arabic font.
- Packaged (MSIX) gets clean install, auto-update via App Installer and Store distribution; unpackaged is a simple exe and installer.
- Controls gallery: install "WinUI 3 Gallery" from the Microsoft Store for live examples and XAML to copy.
- Windows Community Toolkit adds SettingsCard, Segmented and more Fluent controls.

## Pitfalls
- WinUI 3 has no XAML designer in Visual Studio; use Hot Reload instead.
- Unpackaged apps need the Windows App SDK runtime or `WindowsAppSDKSelfContained`.
- Accessing UI from a background thread throws `RPC_E_WRONG_THREAD`.

## Done when
- [ ] App launches on a clean Windows 10 1809+ or Windows 11 machine.
- [ ] Mica, light and dark themes and high contrast all look right.
- [ ] Keyboard navigation and screen reader names work.
- [ ] Release package is signed (see `app-desktop-auto-update`).
