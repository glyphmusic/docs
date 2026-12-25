---
description: Bring your library from Spotify, YouTube Music, SoundCloud, Deezer or Last.fm without logging in, or import single playlists from links and files.
---

# Transfer music

Glyph copies your lists and the song details, never audio files. Every song is
matched to a legal full source, ISRC first; songs without one yet stay in the
list and are tried again when you play them.

Open **Settings › Transfer music** or **Library › Transfer music**. *Transfer
music* is in the apps, not in the web player.

## Whole libraries

| From | What comes over | How |
| --- | --- | --- |
| Spotify | liked songs, playlists | copy them in the Spotify app and paste |
| Liner | locally saved songs, albums and public playlists | select saved tracks on desktop or paste share links |
| YouTube Music | playlists, liked music | playlist links; private lists from a Google Takeout file |
| SoundCloud | likes | link to your public profile |
| Deezer | favourites, playlists, albums, artists | link to your public profile |
| Last.fm | loved tracks | your user name |

Pick what should come over, then **Transfer**. It runs in the background while
you keep listening, and continues after a restart (*Unfinished › Continue*). A
list you transfer twice only gets its new songs.

The cover of a playlist comes along when it has one of its own. If not, Glyph
makes one of its songs. A cover you picked in Glyph is never replaced.

When it is done, Glyph shows **unsure matches** (found, but maybe a live or
remastered version) and songs **not found yet**. Both stay in your lists.

### Many lists at once

* **Paste again** to add more lists; all links collect on the page. You can
  also drop playlist files on it (CSV, JSON, M3U, XSPF, TXT).
* Before you start, **Filter lists…** finds a list by name. Each list can be
  renamed and sent to a new playlist, Liked Songs or a playlist you have.
* While it runs, every list shows its own progress (*Reading*, *Matching*,
  *Done*), and a banner keeps showing it when you leave the page.
* **Retry failed** tries the lists that did not work again.
* Very large lists are saved right away; their songs are matched when you play
  them (*Matched on playback*).

### Spotify

1. Open **Liked Songs** (or any playlist) in the Spotify desktop app or the web
   player.
2. Click a song, press `Ctrl+A` (`Cmd+A` on a Mac), then `Ctrl+C`. That copies
   one link per song, every song of the list.
3. In Glyph press **Paste**. Repeat for more playlists: all links collect on the
   page. Playlist links (right-click › *Share* › *Copy link*) work as well.

Copied songs become your **Liked Songs**, every playlist link its own playlist.

{% hint style="info" %}
Playlist links work for lists of any length in the apps. With more than 100
songs your device reads the list itself, which can take a little longer. The
web player imports up to 100 songs per list. Private lists and Spotify's own
mixes (Discover Weekly, Daily Mix): open them and copy the songs as above.
{% endhint %}

You can also paste the copied songs straight into the search bar: Glyph opens
*Transfer music* with them.

### Liner

Open **Transfer music** and choose **Liner**. On desktop, click **Detect**
beside **Choose files** to find saved Liner tracks. Review the tracks and
select the ones you want to import. You can also paste
links copied with **Share** in Liner, including individual tracks and albums.
Review the song counts and choose where each list should go before transferring.

Glyph reads song details from the local index or the public share page. It
does not sign in to Liner, copy audio or read private playlists. Likes that
are only stored in your Liner account need to be shared separately.

### YouTube Music

* **Public or unlisted playlists:** copy the link (*Share › Copy*) and press
  **Paste**.
* **Liked music and private playlists:** export them with
  [Google Takeout](https://takeout.google.com/settings/takeout/custom/youtube)
  (*YouTube and YouTube Music*, only *playlists* is needed), unzip the download
  and pick the CSV files from the `playlists` folder with **Choose files**.
  Takeout only holds video IDs; Glyph looks up the titles itself.

### SoundCloud, Deezer, Last.fm

Enter your profile link or name and click **Next**. Only what is public on the
profile is visible.

* **SoundCloud:** your likes come over. Sets come over by pasting their links
  (see below). Reading SoundCloud uses the Glyph server's key; with an own
  `soundcloud_client_id` in the [settings file](config-file.md) the app also
  reads your playlists and followed artists itself.
* **Deezer:** favourites, playlists, saved albums and followed artists.
* **Last.fm:** loved tracks (through the server's Last.fm key). With an own
  Last.fm key your top tracks can come over as a playlist too.

## Single playlists by link

Paste a link into **New playlist**, into search, or under *Playlist by link*:

| Service | Links that work |
| --- | --- |
| Spotify | playlists, albums, artists (top songs), songs, `spotify.link` |
| Deezer | playlists, albums, artists, profiles, songs, `deezer.page.link` |
| SoundCloud | sets, likes, a user's tracks, songs, `on.soundcloud.com` |
| YouTube | playlists (also YouTube Music) |
| Liner | shared tracks, albums and public playlists on `link.tryliner.fun` |
| Apple Music | public playlists and albums |
| Bandcamp | albums and songs |
| Last.fm | profiles (loved tracks) |

None needs a key. Glyph tries the Glyph server first, then your own
[API keys](direct-mode-and-keys.md) if you set any, then the public pages.
Short links are only followed to the service they belong to.

Tidal and Apple Music libraries: paste public playlist links or use a file.

## Playlist files

*Playlist file › Choose file* (or **Import file** in *New playlist*) reads:

* **CSV** from Exportify, TuneMyMusic and similar tools
* the **Spotify data export** (JSON)
* **M3U / M3U8** and **XSPF**
* **TXT**: one song per line (`Artist - Title`), or CSV text with a header
* **Google Takeout** CSVs of YouTube playlists

You can also drag music files from your computer into a playlist.
