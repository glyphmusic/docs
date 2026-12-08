---
description: Send songs, albums, playlists, and share links straight from Glyph Browser to Glyph Music with one click.
---

# Glyph Music handoff

Glyph Browser detects music pages automatically while you browse and lets you send them straight to Glyph Music on your computer or phone.

## Supported platforms and links

When **Music links** detection is turned on (enabled by default under `glyph://settings`), Glyph Browser spots playable tracks, albums, playlists, artists, and rooms on:

* **Streaming & open platforms:** Spotify, Apple Music, YouTube, SoundCloud, Deezer, Tidal, Bandcamp, Audius, Jamendo, and the Internet Archive
* **Glyph links:** `glyph.my/p/...` and `music.glyph.my/p/...` shared playlists, plus `glyph.my/jam/...` and `music.glyph.my/jam/...` Jam rooms

## One-click Play in Glyph

Whenever the active tab is on a supported music URL, the address bar highlights a **Play in Glyph** action. Clicking it hands the URL directly to Glyph Music.

You can also open the **Glyph** side panel (`Ctrl Shift G`) at any time to:

* See whether Glyph Music is currently running on your machine.
* Launch Glyph Music if it is closed.
* Search Glyph Music directly from the panel without leaving your current webpage.
* Jump to **Glyph Music**, **Glyph Web**, **Glyph ID**, **Plugins**, **Jam**, **Docs**, or **Errors**.

## How local handoff works

{% hint style="info" %}
Music handoff on desktop stays strictly on your machine. Nothing is sent through a remote server.
{% endhint %}

1. On desktop, Glyph Browser talks to the local Glyph Music app over loopback **`127.0.0.1:47613`**.
2. If Glyph Music is not running yet when you click **Play in Glyph**, Glyph Browser opens the `glyph://open` URI scheme to launch Glyph Music and retries briefly once it comes up.
3. On Android, handoff uses the native `glyph://open` Android intent directly.

You can check the live connection status or turn local status polling off under **`glyph://settings/music`**. If handoff fails, Glyph Browser displays [`gx-brw-003`](troubleshooting.md#gx-brw-003-glyph-music-handoff-failed).

## Turn the connection off

Don't use Glyph Music? Open **`glyph://settings/music`** and turn off **Connect to Glyph Music**. The browser then never talks to the Glyph Music app: no status checks, no **Play in Glyph**, no music search on the start page or in the side panel, and no music icons on tabs. Turn it back on at any time.
