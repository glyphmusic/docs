---
description: Which legal sources Glyph searches, search tips and operators, playlist results, YouTube resolvers and artist pages.
---

# Search and sources

Glyph only plays legal, free sources. A search asks all enabled sources at once
and merges the answers into one list. The song that fits your words best and
that most people know comes first; what you listen to decides between equally
good matches.

| Source | What you get |
| --- | --- |
| Audius, Jamendo, Internet Archive | full songs |
| Deezer | official 30-second previews and rich metadata (albums, artists) |
| YouTube | full songs through r-dlp or yt-dlp, or the embedded player |
| SoundCloud | the official embedded player |

Order and on/off switches are under **Settings › Playback › Sources**.

The **Online search via** setting on that page chooses **Glyph server**
(default) or **This device**. *This device* contacts enabled providers directly
from your device, including when the Glyph server is rate-limited or blocked by
a provider. Providers that require API keys use your own configured keys. This
choice stays on this device and applies to further result pages too. When
search, YouTube playback or recommendations run on this device, the
[playback mode button](notifications.md#buttons-at-the-top-right) shows at the
top right of the apps. Click it to see what runs where. Results
use the normal playback and library actions. YouTube playback is configured
separately: select **Local** for YouTube as well to resolve its audio without
the Glyph server.

{% hint style="info" %}
This setting is about online sources. Music files on your computer are under
**Library › Local files**; see [Local files](local-files.md).
{% endhint %}

## Tips

* `"quoted words"` match exactly.
* Use [search operators](#search-operators) to narrow results by source,
  artist, title, album, length and more.
* Results that only match a song's **lyrics** appear in their own section,
  marked *In lyrics*.
* Glyph waits until you stop typing before it searches, so typing fast does not
  send a request per key.
* Small typos still find the song (`beleiver`, `metalica`), and songs you
  picked from search before rank higher.
* **Quick jump** shows matches from your library while you type: playlists,
  artists, albums, local songs and app pages (Settings, Stats, ...). Pick one
  with `Up` / `Down` and `Enter`. An empty search field shows your recent
  searches.
* The search on the computer also finds **settings**. Simple on / off settings
  can be switched right there with `Enter`; the others open Settings on their
  row.
* Paste a playlist, album or profile link from Spotify, Deezer, SoundCloud,
  YouTube, Apple Music, Bandcamp, Last.fm or Liner to import it. See
  [Transfer music](transfer-music.md).
* To search without leaving a trace in your history, use
  [private listening](accounts.md#private-listening).
* To name a song from a file, a video or a recording, use
  [Identify music](identify-music.md).
* Add a version to find it: `wake me up remix`, `mr brightside live`,
  `blinding lights slowed`. Without it, the original comes first and radio
  edits, remixes, live versions and covers follow further down.

## Best matches, filters and playlist results

A new search shows only the best matches: enough songs to fill the screen, the
artist, a row of albums and a fitting mix or playlist. **Show all** opens the full list with the filters. The
filters stay while you refine the same search; a different search starts with
the best matches again.

Above the full list, switch between **All**, **Tracks**, **Albums**, **Artists**,
**People**, **Playlists** and, when there are any, **Plugins**.

Playlist results can come from your own library, from public Glyph playlists
(signed in) and from Deezer. Deezer playlists need the Deezer source switched on, at least three
characters, and do not show with *Online search via: This device* or *Use
YouTube only*.

Public Glyph and Deezer playlists show how many Glyph listeners saved them. Each
signed-in listener counts once. When names match equally well, the most saved
ones come first.

## Search operators

Type operators anywhere in the search bar, in upper or lower case, and combine
them freely.

| Operator | Example | Shows only |
| --- | --- | --- |
| `yt:` `au:` `sc:` `sp:` `dz:` `ja:` `ia:` | `yt: believer` | songs from YouTube, Audius, SoundCloud, Spotify, Deezer, Jamendo or Internet Archive |
| `youtube:`, `soundcloud:`, ... | `soundcloud: drake` | the same, with the full source name |
| `artist:` / `a:` / `by:` | `believer artist:imagine dragons` | songs by that artist |
| `title:` / `t:` / `song:` | `title:halo` | songs with that in the title |
| `album:` / `al:` | `album:kind of blue` | songs from that album |
| `-word`, `-"two words"` | `believer -live` | songs without that word |
| `explicit:yes` / `explicit:no` | `explicit:no eminem` | explicit or clean songs |
| `dur:` | `dur:>3`, `dur:<2:30`, `dur:3-5`, `dur:long`, `dur:short` | songs of that length (minutes or m:ss) |

* Several sources at once show songs from any of them: `yt: sc: believer`.
* The value of `artist:`, `title:` and `album:` runs to the next operator, so
  put other words before it.
* `-word` matches whole words: `-live` keeps "Deliver".
* Operators filter the results; Glyph still searches all enabled sources. A
  source that is switched off shows nothing.
* Songs without a known length are left out when `dur:` is used.
* Words with an unknown prefix, such as `Re:Zero`, are searched as typed.

## YouTube

YouTube needs a resolver. Glyph offers **r-dlp**, its own fast resolver, and
can also use **yt-dlp**. Both are optional downloads in **Settings › Playback ›
Sources › YouTube extractor**. *Local* resolves on your computer; *Server* lets your Glyph server
(and its companion) do it. *Use YouTube only* never falls back to other sources
or previews.

## Explicit-content ratings

An **E** marks a song rated explicit. YouTube does not provide this rating, so
Glyph looks up otherwise unrated YouTube results in Deezer. A matching song
uses its explicit or clean rating; a **?** means no rating was found.
**Hide explicit songs** also hides songs with an unknown rating.

## Artists and albums

Artist pages show popular songs, the full discography (albums, EPs and singles),
the full song catalog from the server with the real song count, genre tags,
external links, similar artists and a verified badge next to verified names.
**About** opens the biography when one is found. Playing an artist adds the
artist itself to *Recently played*. When a song has several artists, click a
name to open that artist.

On a computer, **Show the whole photo** at the top right of an artist page
grows a large artist photo to fill the page. Press the button again, click the
photo or press `Esc` to make it small. On a phone, pull the page down.

**Coming soon** lists singles, EPs and albums with an announced release date.
Press **Notify me** to get a reminder on this device; see
[Notifications](notifications.md).

Popular songs are the search results credited to the artist, also as a
featured artist or as a YouTube *Artist - Topic* channel. When the search finds
none (for example for names in another script), the page shows the songs of
the artist's latest releases instead.

Follow an artist with the button on their page. **Home** then shows their
[new releases](home.md#new-from-artists-you-follow). The radio button on an artist page plays songs
similar to theirs.
