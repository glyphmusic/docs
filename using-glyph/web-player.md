---
description: Listen to Glyph in any browser at glyph.my/web, install it as a web app, and see what stays exclusive to the desktop and phone apps.
---

# Web player

Open **[glyph.my/web](https://glyph.my/web)** to use Glyph directly in your
browser, with no download and no account required. It runs the same interface as
the desktop and Android apps, adapted for both desktop and mobile screens.

## Install as an app (PWA)

The web player can be installed from your browser, for an app icon and its own
window without browser bars. Glyph offers it with a banner on Home (on small
screens), with **Install App** in the menu, and under **Settings › About ›
Install as app**.
Where the browser allows it, **Install Glyph** does it in one step; otherwise
Glyph shows the steps:

* **Chrome, Edge, Brave, Android:** open the browser menu and choose **Install
  app** or **Add to Home screen**.
* **iPhone and iPad (Safari):** tap **Share**, then **Add to Home Screen**, then
  **Add**. In other browsers on iOS, Glyph asks you to open the link in Safari.
* **Safari on a Mac:** **File › Add to Dock**, then open Glyph from the Dock.

## What works in the browser

* **Search and playback:** search all enabled sources and play full songs from
  direct sources (Audius, Jamendo, Internet Archive) and from YouTube (in its
  official player), plus 30-second previews from Deezer. Without an account,
  Glyph tries the direct sources first and YouTube after them. Upcoming songs in
  your queue preload automatically.
* **Library and end-to-end encrypted sync:** sign in with your `@handle` to
  sync your liked songs, playlists, followed artists, saved albums, listening
  statistics and settings end-to-end encrypted with your desktop and phone apps.
  Without an account, your library stays in your browser (`localStorage` and
  `IndexedDB`).
* **Shared links:** opening a `glyph.my/p/...` link in a browser opens it right
  in the web player, ready to play, save to your library or open in the app.
* **Connect:** signed in, you can see your online desktop and phone devices in
  the Connect panel and control or transfer playback between them.
* **Mini player:** in browsers that support Document Picture-in-Picture, the
  mini player opens as a floating window on top of other tabs (with a popup
  fallback elsewhere).
* **Notifications:** choose what notifies you under **Settings ›
  Notifications**.
* **Discord Rich Presence:** under **Settings › Integrations**, either through
  a running desktop app on your account or directly with a Discord token, see
  [Integrations](integrations.md).
* **AI assistants (MCP):** signed in, you can turn on server-relay MCP under
  **Settings › Integrations** so remote assistants can control playback and read
  your library while the tab is open.
* **Music videos:** the *Video* view in Now Playing, see
  [Music videos](now-playing.md#music-videos).
* **Taste and Daily Mixes** include [Glyph Drift](taste.md#glyph-drift-beta),
  which can keep music playing when the queue ends.
* **[Plugins](plugins.md)** can add themes and looks, change text and hide
  settings in the browser.
* **Appearance:** colour themes, background visualizer, background pictures
  (stored in the browser), performance mode and GPU/CPU animations.

## Playing in the background on a phone

On iPhone, iPad and Android, music goes on when you lock the screen or open
another app, and the lock screen has the controls. This works in the browser
and as an installed web app.

* **Signed in:** all full songs. YouTube songs come as audio through the Glyph
  server, because phones stop the YouTube player in the background. If the
  server cannot deliver a song, the YouTube player takes over, and that one only
  plays while Glyph is on the screen.
* **Without an account:** songs from direct sources (Audius, Jamendo, Internet
  Archive). YouTube songs stop when you leave Glyph.

## When your browser blocks YouTube

Direct sources stream straight from the provider, and YouTube songs play in the
official YouTube player (`youtube-nocookie.com`). Some browsers, Safari among
them, do not let that player start by itself.

* **Signed in:** if the browser blocks YouTube, or no sound starts within 15
  seconds, the song plays as audio through the Glyph server instead. If that
  fails too, the song stops and Glyph tells you that YouTube and the Glyph
  server are blocked.
* **Without an account:** press play again. The Glyph server does not stream
  audio to guests.

## Available only in the desktop and phone apps

Features that need native audio processing, local file access or home-network
protocols require the installed app ([Install](../getting-started/install.md)):

* Offline downloads, [local music folders](local-files.md) and [Identify
  music](identify-music.md)
* Equalizer, crossfade, volume levelling, spatial audio and output device
  selection
* Local YouTube extraction (`r-dlp` / `yt-dlp`) and full SoundCloud streams
* [Speakers and TVs](devices.md) (Chromecast, AirPlay, UPnP/DLNA, Sonos, MPD)
* [Jam](jam.md): hosting and joining
* Running scripts and WebAssembly code from [plugins](plugins.md)
* Local HTTP MCP server (`127.0.0.1`), Stream Deck, system tray and autostart

## Self-hosting the web player

The Cloudflare Worker bundles the web player automatically at `/web`. On a
[native server](../self-hosting/native.md), build the web bundle from
`glyph-apps/glyph-ui` (`npm run build:web`) and point `web_dir` in `server.toml`
(or `GLYPH_WEB_DIR`) at the built folder.

## Related error codes

See [Error codes: Web Player](../help/error-codes.md#web-web-player) (`GX-WEB-*`), including [`gx-web-001`](../help/error-codes.md#gx-web-001) (browser blocked playback), [`gx-web-002`](../help/error-codes.md#gx-web-002) (API request failed), and [`gx-web-003`](../help/error-codes.md#gx-web-003) (feature requires native app). Machine-readable list: [errors.glyph.my/area/web](https://errors.glyph.my/area/web).
