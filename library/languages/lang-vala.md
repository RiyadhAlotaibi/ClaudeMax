---
id: lang-vala
title: Vala
category: languages
tags: [vala, gnome, gtk, gobject, linux-desktop, meson]
summary: Build native GNOME and GTK 4 apps in Vala with GObject classes, properties, signals, async, GError handling and Meson.
---
<!-- ClaudeMax by Riyadh Alotaibi - MIT License -->

# Vala

**Use when:** writing Linux desktop apps for GNOME or elementary OS, GTK 4 tools, or GObject
libraries usable from C, Python and JavaScript via GObject Introspection.

## Quick start
```bash
sudo apt install valac meson libgtk-4-dev  # (ask first)
valac --pkg gio-2.0 shop.vala -o shop && ./shop
meson setup build && meson compile -C build && meson test -C build
```
```vala
public class Product : Object {
    public string name { get; construct; }
    public double price { get; construct; }
    public signal void sold_out ();

    public Product (string name, double price) {
        Object (name: name, price: price);
    }
}

errordomain ShopError { NOT_FOUND }

Product find (GenericArray<Product> items, string name) throws ShopError {
    for (var i = 0; i < items.length; i++) {
        if (items[i].name == name) return items[i];
    }
    throw new ShopError.NOT_FOUND ("no product %s", name);
}

int main (string[] args) {
    var items = new GenericArray<Product> ();
    items.add (new Product ("Oud", 250));
    items.add (new Product ("Musk", 90));
    items.foreach ((p) => {
        if (p.price > 100) print ("%-8s %8.2f SAR\n", p.name, p.price);
    });
    try {
        find (items, "Saffron");
    } catch (ShopError e) {
        printerr ("%s\n", e.message);
    }
    return 0;
}
```

## Core moves
- Vala compiles to C with GObject; memory is reference counted automatically.
- Properties with `construct` plus `Object (name: ...)` constructors work with GTK Builder and Blueprint UI files.
- Signals (`public signal void changed ();`) connect with `obj.changed.connect (() => {...})`.
- `async` methods with `yield` for non-blocking I/O via GIO.
- Errors use `errordomain` and `throws`; unhandled ones produce compiler warnings, treat them as errors.
- Meson plus a Flatpak manifest is the standard GNOME build and distribution path.
- Tests with `GLib.Test.add_func ("/shop/find", () => {...})` registered in `meson test`.

## Pitfalls
- Reference cycles (parent holds child, child holds parent) leak; mark one side `weak` or `unowned`.
- `unowned` returns are not copied; do not keep them after the owner is freed.
- Mismatched `--pkg` versions (gtk+-3.0 vs gtk4) produce confusing C compiler errors.
- Closures capturing `this` inside long-lived signal handlers keep objects alive; disconnect on dispose.

## Done when
- [ ] `meson compile` builds with no Vala or C warnings.
- [ ] `meson test` passes.
- [ ] App runs from a Flatpak build if it ships to users.
