---
id: app-dotnet-maui
title: .NET MAUI
category: apps
tags: [maui, dotnet, csharp, xaml, mvvm, cross-platform]
summary: Build Android, iOS, Windows and macOS apps in C# and XAML with .NET MAUI, MVVM Toolkit, Shell navigation and RTL support.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# .NET MAUI

**Use when:** a C# team wants one codebase for mobile and Windows desktop, reusing .NET libraries and an ASP.NET backend.

## Quick start
```bash
dotnet workload install maui   # (ask first)
dotnet new maui -n RiyadhShop && cd RiyadhShop
dotnet add package CommunityToolkit.Mvvm   # (ask first)
dotnet build -t:Run -f net9.0-android
```
```csharp
// ViewModels/CatalogViewModel.cs
public partial class CatalogViewModel(IProductApi api) : ObservableObject
{
    [ObservableProperty] private bool isBusy;
    public ObservableCollection<Product> Products { get; } = [];

    [RelayCommand]
    private async Task LoadAsync()
    {
        if (IsBusy) return;
        try { IsBusy = true; Products.Clear(); foreach (var p in await api.GetProductsAsync()) Products.Add(p); }
        catch (Exception ex) { await Shell.Current.DisplayAlert("خطأ", ex.Message, "حسناً"); }
        finally { IsBusy = false; }
    }

    [RelayCommand]
    private Task OpenAsync(Product p) => Shell.Current.GoToAsync($"product?id={p.Id}");
}
```
```xml
<!-- Views/CatalogPage.xaml -->
<ContentPage xmlns="http://schemas.microsoft.com/dotnet/2021/maui" xmlns:x="http://schemas.microsoft.com/winfx/2009/xaml"
             xmlns:vm="clr-namespace:RiyadhShop.ViewModels" xmlns:models="clr-namespace:RiyadhShop.Models" x:Class="RiyadhShop.Views.CatalogPage"
             x:DataType="vm:CatalogViewModel" FlowDirection="RightToLeft" Title="المنتجات">
  <RefreshView IsRefreshing="{Binding IsBusy}" Command="{Binding LoadCommand}">
    <CollectionView ItemsSource="{Binding Products}" SelectionMode="None">
      <CollectionView.ItemTemplate>
        <DataTemplate x:DataType="models:Product">
          <Border StrokeShape="RoundRectangle 16" Padding="12" Margin="12,6">
            <Grid ColumnDefinitions="64,*" ColumnSpacing="12">
              <Image Source="{Binding Image}" HeightRequest="64" Aspect="AspectFill" /><Label Grid.Column="1" Text="{Binding Name}" FontAttributes="Bold" />
            </Grid>
          </Border>
        </DataTemplate>
      </CollectionView.ItemTemplate>
    </CollectionView>
  </RefreshView>
</ContentPage>
```
```csharp
// MauiProgram.cs
builder.Services.AddSingleton<IProductApi, ProductApi>().AddTransient<CatalogViewModel>().AddTransient<CatalogPage>();
Routing.RegisterRoute("product", typeof(ProductPage));
```
```bash
dotnet publish -f net9.0-android -c Release
dotnet publish -f net9.0-ios -c Release           # needs a Mac build host
dotnet publish -f net9.0-windows10.0.19041.0 -c Release
```

## Core moves
- MVVM Toolkit source generators (`[ObservableProperty]`, `[RelayCommand]`) remove boilerplate.
- `x:DataType` on pages and templates enables compiled bindings: faster and checked at build time.
- Register pages and view models in DI; inject them through constructors.
- RTL: set `FlowDirection="RightToLeft"` or bind it to the current culture; use `Start` and `End` alignment.
- `SecureStorage.Default.SetAsync("token", t)` for tokens; `Preferences` only for non-secret settings.
- Use `CollectionView` (virtualized), never `ListView` or a `StackLayout` of 500 items.

## Pitfalls
- iOS builds require a paired Mac with Xcode; plan CI on macOS runners.
- Images in `Resources/Images` must be lowercase names with no dashes; MAUI resizes them from SVG at build.
- Debug builds are slow (interpreter); judge performance only in Release with AOT or trimming.

## Done when
- [ ] App runs in Release on Android, iOS and Windows.
- [ ] Compiled bindings everywhere (no binding warnings in the build).
- [ ] Arabic layout flips correctly.
- [ ] Tokens stored with SecureStorage.
