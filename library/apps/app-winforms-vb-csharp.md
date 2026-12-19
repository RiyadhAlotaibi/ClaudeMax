---
id: app-winforms-vb-csharp
title: Windows Forms with VB.NET and C#
category: apps
tags: [winforms, vbnet, csharp, dotnet, desktop, rtl]
summary: Build quick Windows desktop tools in Windows Forms with VB.NET or C# on modern .NET, async I/O, data binding, RTL Arabic and high DPI.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Windows Forms with VB.NET and C#

**Use when:** you need a simple internal Windows tool fast (inventory, label printing, data entry), or you maintain a legacy WinForms app and want it on modern .NET.

## Quick start
```bash
dotnet new winforms -lang "VB" -n RiyadhTool     # VB.NET (ask first)
dotnet new winforms -n RiyadhToolCs              # C# (ask first)
dotnet run --project RiyadhTool
```
```vb
' VB.NET: Form1.vb
Imports System.Net.Http
Imports System.Net.Http.Json

Public Class Form1
    Private ReadOnly http As New HttpClient With {.BaseAddress = New Uri("https://api.example.sa/")}
    Private ReadOnly products As New BindingSource()

    Private Sub Form1_Load(sender As Object, e As EventArgs) Handles MyBase.Load
        Me.RightToLeft = RightToLeft.Yes
        Me.RightToLeftLayout = True
        Me.Text = "إدارة المخزون"
        ProductsGrid.DataSource = products
        ProductsGrid.AutoSizeColumnsMode = DataGridViewAutoSizeColumnsMode.Fill
    End Sub

    Private Async Sub LoadButton_Click(sender As Object, e As EventArgs) Handles LoadButton.Click
        LoadButton.Enabled = False
        Try
            Dim items = Await http.GetFromJsonAsync(Of List(Of Product))("v1/products")
            products.DataSource = items
            StatusLabel.Text = $"تم تحميل {items.Count} منتج"
        Catch ex As HttpRequestException
            MessageBox.Show("تعذر الاتصال بالخادم: " & ex.Message, "خطأ", MessageBoxButtons.OK, MessageBoxIcon.Error,
                            MessageBoxDefaultButton.Button1, MessageBoxOptions.RtlReading Or MessageBoxOptions.RightAlign)
        Finally
            LoadButton.Enabled = True
        End Try
    End Sub
End Class

Public Class Product
    Public Property Id As String
    Public Property Name As String
    Public Property Stock As Integer
End Class
```
```csharp
// C# equivalent handler
private async void LoadButton_Click(object sender, EventArgs e)
{ LoadButton.Enabled = false; try { products.DataSource = await http.GetFromJsonAsync<List<Product>>("v1/products"); } finally { LoadButton.Enabled = true; } }
```
```xml
<!-- .csproj high DPI and modern defaults -->
<ApplicationHighDpiMode>PerMonitorV2</ApplicationHighDpiMode>
<ApplicationDefaultFont>Segoe UI, 9.75pt</ApplicationDefaultFont>
<ApplicationVisualStyles>true</ApplicationVisualStyles>
```
```bash
dotnet publish -c Release -r win-x64 --self-contained -p:PublishSingleFile=true -p:IncludeNativeLibrariesForSelfExtract=true
```

## Core moves
- Async event handlers (`Async Sub ... Handles`, `async void` for events only) keep the UI responsive; the continuation returns to the UI thread automatically.
- Arabic: set `RightToLeft = Yes` and `RightToLeftLayout = True` on the form; message boxes need `RtlReading` and `RightAlign` options.
- `BindingSource` between data and `DataGridView` gives sorting, current item and change notification for free.
- Use `TableLayoutPanel` and `Anchor`/`Dock` instead of absolute positions so layouts survive DPI and RTL changes.
- Settings: `My.Settings` (VB) or `Properties.Settings` for user preferences; secrets via Windows DPAPI (`ProtectedData.Protect`).
- Migrate .NET Framework apps with the .NET Upgrade Assistant (`dotnet tool install -g upgrade-assistant`) (ask first).

## Pitfalls
- Touching controls from a background thread throws; use `Await` or `Control.Invoke`.
- `.Result` or `.Wait()` on a task in a click handler deadlocks the UI.
- Hard-coded pixel sizes look broken at 150 percent scaling.

## Done when
- [ ] UI stays responsive during network and file work.
- [ ] Layout is correct in Arabic RTL and at 100, 150 and 200 percent scaling.
- [ ] Errors show friendly Arabic messages and are logged.
- [ ] Single-file self-contained publish runs on a clean PC.
