---
description: Open-source music player, native browser, and private Glyph ID across desktop, Android, iPhone, iPad, and the web.
---

# Welcome to Glyph

Glyph is a free, open-source family of native Rust apps: **Glyph Music** ([music.glyph.my](https://music.glyph.my), plus [glyph.my/web](https://glyph.my/web)), **Glyph Browser** (not released yet), and **Glyph ID** ([id.glyph.my](https://id.glyph.my)). Glyph Music searches many legal music sources at the same time, merges the results into one list, and keeps your library, playlists, lyrics, and downloads in one fast app.

{% hint style="info" %}
Glyph's core and audio engine are written in Rust, with a shared design across desktop, Android, iPhone, iPad, and the web player. There are no ads, no subscriptions, and no telemetry. A Glyph ID account is optional.
{% endhint %}

## Where to start

* [Install Glyph](getting-started/install.md) on desktop, Android, iPhone or
  iPad, open the [web player](using-glyph/web-player.md) and take the
  [first steps](getting-started/first-steps.md).
* Manage your optional account, devices, connected apps, and OAuth 2.1 access in the
  [Glyph ID](glyph-id/README.md) docs ([id.glyph.my](https://id.glyph.my)).
* Look up any option in the [settings reference](using-glyph/settings-reference.md), any key in
  [keyboard shortcuts](getting-started/keyboard-shortcuts.md), and any `GX-*` code at
  [errors.glyph.my](https://errors.glyph.my).
* [Ask an AI](getting-started/ask-an-ai.md): connect your assistant to these docs at
  `https://docs.glyph.my/mcp` or to error lookups at `https://errors.glyph.my/mcp`.
* Learn how [Home](using-glyph/home.md) and
  [search and sources](using-glyph/search-and-sources.md) work, and
  [identify a song](using-glyph/identify-music.md) from a file or recording.
* Run [your own server](self-hosting/overview.md) at home, on a VPS, or on Cloudflare, and see
  [Subdomains and routing](self-hosting/subdomains.md).
* See [what's new](whats-new.md) in every release.

## The parts of Glyph

| Part | What it does | Repository |
| --- | --- | --- |
| Glyph Music & Web | Desktop app, Android app, iPhone and iPad app, and `/web` browser player | [glyphmusic/apps](https://github.com/glyphmusic/apps) |
| Glyph Browser | Native desktop and Android browser with Glyph ID bookmark sync and music handoff ([docs](browser/README.md)) | not released yet |
| Server and CLI | Search, Glyph ID, OAuth 2.1, sync, sharing, subdomains, docs/errors MCP; the `glyph` command | [glyphmusic/server](https://github.com/glyphmusic/server) |
| Companion | Optional helper that gives a Cloudflare server YouTube | [glyphmusic/companion](https://github.com/glyphmusic/companion) |
| r-dlp | Fast YouTube audio resolver used by the app and companion | [glyphmusic/r-dlp](https://github.com/glyphmusic/r-dlp) |
