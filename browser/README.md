---
description: Fast native desktop and Android browser built for Glyph, with encrypted Glyph ID bookmark sync and one-click Glyph Music handoff.
---

# Glyph Browser

**Glyph Browser** is a standalone native browser for Windows, macOS, Linux, and Android. It pairs a minimal dark frame and built-in `glyph://settings` with optional encrypted [Glyph ID](../glyph-id/README.md) bookmark sync and one-click handoff to Glyph Music.

{% hint style="info" %}
Glyph Browser is not released yet. There is no public download so far; these
pages describe the version in development.
{% endhint %}

{% hint style="info" %}
No account is required. Glyph Browser has no ads, no analytics, and no telemetry. Your open tabs, browsing history, and local bookmarks stay on your device.
{% endhint %}

## How it is built

Instead of bundling a separate browser engine, Glyph Browser wraps your system's native webview inside a lightweight Rust and Tauri shell:

| Platform | Webview engine | Music handoff |
| --- | --- | --- |
| Windows | Microsoft Edge WebView2 | Local loopback (`127.0.0.1:47613`) + `glyph://open` |
| macOS | Apple WebKit (WKWebView) | Local loopback (`127.0.0.1:47613`) + `glyph://open` |
| Linux | WebKitGTK | Local loopback (`127.0.0.1:47613`) + `glyph://open` |
| Android | Android WebView (`android.webkit.WebView`) | Android `glyph://open` intent |

## What is in this section

* [Browsing, tabs and start page](browsing-and-tabs.md): start page, Web and Music search, tabs, bookmarks, shortcuts, and Android controls.
* [Glyph ID and bookmark sync](glyph-id-and-sync.md): signing in via pairing code or tab, syncing bookmarks across browsers, approving other devices, and self-hosted servers.
* [Glyph Music handoff](music-handoff.md): supported music platforms, one-click Play in Glyph, the Glyph side panel, and loopback details.
* [Settings reference (`glyph://settings`)](settings.md): every setting, direct `glyph://` URL, font, and icon style option.
* [Troubleshooting and error codes](troubleshooting.md): fixing page load, handoff, sync, and pairing issues (`GX-BRW-001` through `GX-BRW-006`).
