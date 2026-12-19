---
id: app-wpf
title: WPF
category: apps
tags: [wpf, dotnet, csharp, xaml, mvvm, desktop]
summary: Build or modernize Windows desktop apps with WPF on modern .NET, MVVM Toolkit, DI with Generic Host, data binding and Fluent styling.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# WPF

**Use when:** you build line-of-business Windows apps (POS, inventory, accounting) or maintain an existing WPF codebase; it is mature, fast and stable.

## Quick start
```bash
dotnet new wpf -n RiyadhPos && cd RiyadhPos   # (ask first)
dotnet add package CommunityToolkit.Mvvm && dotnet add package Microsoft.Extensions.Hosting   # (ask first)
dotnet run
```
```csharp
// App.xaml.cs: Generic Host for DI, config and logging
public partial class App : Application
{
    public static IHost Host { get; } = Microsoft.Extensions.Hosting.Host.CreateDefaultBuilder()
        .ConfigureServices(s => {
            s.AddSingleton<IProductRepository, SqliteProductRepository>();
            s.AddSingleton<MainViewModel>();
            s.AddSingleton<MainWindow>();
        }).Build();

    protected override async void OnStartup(StartupEventArgs e)
    {
        await Host.StartAsync();
        Host.Services.GetRequiredService<MainWindow>().Show();
    }
    protected override async void OnExit(ExitEventArgs e) { await Host.StopAsync(); Host.Dispose(); }
}

// MainViewModel.cs
public partial class MainViewModel(IProductRepository repo) : ObservableObject
{
    [ObservableProperty] private string query = "";
    public ObservableCollection<Product> Results { get; } = [];
    partial void OnQueryChanged(string value) => SearchCommand.Execute(null);
    [RelayCommand] private async Task SearchAsync() { Results.Clear(); foreach (var p in await repo.SearchAsync(Query)) Results.Add(p); }
}
```
```xml
<!-- MainWindow.xaml (remove StartupUri from App.xaml) -->
<Window x:Class="RiyadhPos.MainWindow" xmlns="http://schemas.microsoft.com/winfx/2006/xaml/presentation"
        xmlns:x="http://schemas.microsoft.com/winfx/2006/xaml" Title="نقطة البيع" Width="1100" Height="700"
        FlowDirection="RightToLeft" FontFamily="Segoe UI">
  <DockPanel Margin="16">
    <TextBox DockPanel.Dock="Top" Text="{Binding Query, UpdateSourceTrigger=PropertyChanged, Delay=250}" Padding="10" />
    <DataGrid ItemsSource="{Binding Results}" AutoGenerateColumns="False" IsReadOnly="True"
              EnableRowVirtualization="True" Margin="0,12,0,0">
      <DataGrid.Columns>
        <DataGridTextColumn Header="المنتج" Binding="{Binding Name}" Width="*" />
        <DataGridTextColumn Header="السعر" Binding="{Binding Price, StringFormat={}{0:N2} ر.س}" />
      </DataGrid.Columns>
    </DataGrid>
  </DockPanel>
</Window>
```
```csharp
// MainWindow.xaml.cs
public MainWindow(MainViewModel vm) { InitializeComponent(); DataContext = vm; }
```
```bash
dotnet publish -c Release -r win-x64 --self-contained -p:PublishSingleFile=true
```

## Core moves
- MVVM: no logic in code-behind beyond view concerns; commands and observable properties in view models.
- `Binding ... Delay=250` debounces search boxes without extra code.
- .NET 9 adds the Fluent theme: `<ResourceDictionary Source="pack://application:,,,/PresentationFramework.Fluent;component/Themes/Fluent.xaml" />`; or use WPF UI (lepoco) for a Windows 11 look.
- Keep virtualization on for big lists (`VirtualizingPanel.IsVirtualizing="True"`, `VirtualizationMode="Recycling"`).
- Run I/O with async commands; update collections on the UI thread (`Application.Current.Dispatcher`).
- Local data: SQLite with EF Core or Dapper; receipts via `PrintDialog` and `FlowDocument`.

## Pitfalls
- Binding errors fail silently; watch the Output window or enable `PresentationTraceSources.TraceLevel=High` on a binding.
- Putting a DataGrid inside a ScrollViewer kills virtualization.
- `async void` outside event handlers swallows exceptions; use `[RelayCommand]` async methods.

## Done when
- [ ] No binding errors in the Output window.
- [ ] Large lists (10k rows) scroll smoothly.
- [ ] App is RTL-correct in Arabic and DPI-aware on 150 percent scaling.
- [ ] Single-file publish runs on a clean machine.
