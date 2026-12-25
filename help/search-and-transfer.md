---
description: Fixes when search finds nothing, a link does not open, a transfer misses songs, or a shared link fails.
---

# Search, links and transfer problems

## Search finds nothing or shows an error

1. **"Check server and keys in Settings."** The server did not answer. Look at
   **Settings › Server**.
2. **The server is busy or blocked by a source.** Under **Settings › Playback**, set
   **Playback & search** to *This device*: this computer then asks the sources
   itself. See [Search and sources](../using-glyph/search-and-sources.md).
3. **No YouTube results.** On a Cloudflare server YouTube needs the
   [companion](../self-hosting/companion.md); while it is off, only YouTube is
   missing. With YouTube set to *Local*, Glyph uses r-dlp, or yt-dlp if you chose it.
4. **Too narrow.** `"quoted words"` and
   [operators](../using-glyph/search-and-sources.md#search-operators) only match
   exactly. Remove them to see more.
5. **A source is switched off.** Check the switches under **Settings › Playback ›
   Sources**.

## A pasted link does nothing

* Glyph opens links from Spotify, Deezer, SoundCloud, YouTube, Apple Music,
  Bandcamp, Last.fm and Liner, see [the list](../using-glyph/transfer-music.md#single-playlists-by-link).
  Other services (Tidal, Amazon Music) need a [playlist file](../using-glyph/transfer-music.md#playlist-files).
* **Private playlists** cannot be read by anyone but the owner. Make it public
  for a moment, or use Google Takeout (YouTube) or copying the songs (Spotify).
* **Short links** (`spotify.link`, `on.soundcloud.com`, `deezer.page.link`) are
  followed to their service only. If one fails, open it in the browser and
  paste the long address.

## Importing a playlist with more than 100 songs

* **In the apps** the Glyph server reads lists of up to 100 songs. Longer ones
  are read by your device, which can take a little longer: about a minute for
  every 150 songs of a Spotify playlist. Keep Glyph open until it is done. If
  Spotify stops answering, try again after a few minutes: songs that were
  already read are kept.
* **In the web player** a playlist can have up to 100 songs. Import longer ones
  in the app.
* **Songs do not play on your computer?** r-dlp and yt-dlp are not part of the
  app download. Press **Install r-dlp** in the import window or under
  **Settings › Playback › Sources**.

## "No song or playlist links on the clipboard."

The copy did not reach the clipboard. In the Spotify **desktop app or web
player**, click a song first so the list has focus, then `Ctrl+A`, `Ctrl+C`.
The mobile app cannot copy songs.

## Transfer: songs "not found yet" or "unsure"

* **Unsure matches** were found, but maybe as a live, remastered or different
  version. Check them on the result page; they are already in your list.
* **Not found yet** songs stay in your list. More sources (YouTube) find more:
  turn them on under **Settings › Playback › Sources** and transfer the same
  list again. Only the missing songs are added, nothing doubles.
* The transfer stopped? It continues after a restart under **Transfer music ›
  Unfinished › Continue**.

## "This server allows up to … songs per playlist."

The server owner set a limit. Split the list into two playlists, or use a
server without that limit.

## A shared Glyph link does not open

* **"Could not create or open the Glyph link"**: short `glyph.my` links need an
  account; sign in, or copy the `glyph:` code instead.
* The link opens the browser: click **Open in Glyph** on the page. If nothing
  happens, start Glyph once (it registers itself for `glyph://` links) and try
  again.

## Identify music finds nothing

*On this device* only knows your local files and downloads. Switch to
**Shazam** for other songs, or try a clearer part. See
[Identify music](../using-glyph/identify-music.md#messages) for each message.

## Related error codes

See [Error codes: Search](error-codes.md#srch-search) (`GX-SRCH-*`) and [Import & Migration](error-codes.md#imp-import-migration) (`GX-IMP-*`), including:

* [`gx-srch-002`](error-codes.md#gx-srch-002) / [`gx-srch-003`](error-codes.md#gx-srch-003): Search sources unavailable or partial results
* [`gx-imp-001`](error-codes.md#gx-imp-001) / [`gx-imp-002`](error-codes.md#gx-imp-002) / [`gx-imp-003`](error-codes.md#gx-imp-003): Invalid link, private playlist, or missing playlist
* [`gx-imp-008`](error-codes.md#gx-imp-008) / [`gx-imp-010`](error-codes.md#gx-imp-010): Import cursor expired or update needed for >100 songs
* [`gx-imp-013`](error-codes.md#gx-imp-013): Invalid or oversized Glyph share code

Machine-readable lists: [SRCH](https://errors.glyph.my/area/srch) · [IMP](https://errors.glyph.my/area/imp).
