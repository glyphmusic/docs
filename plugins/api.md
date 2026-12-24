---
description: Reference of everything plugin code can use in Glyph. The interface for scripts and WebAssembly, every function with its arguments, answers and permission, every event, and the limits.
---

# API reference

Plugin code talks to Glyph in JSON. This page lists every function and
event. Scripts (`main.js`) call the same functions through the `glyph`
object; see [Scripts](scripts.md). [Extensions](extensions.md) shows how to build a plugin around them.

## The interface

A plugin is a script (`main.js`, see [Scripts](scripts.md)) or a WebAssembly
module (`wasm32`, no WASI). Scripts get the same functions as the `glyph`
object. WebAssembly modules import three functions from the module `glyph`:

| Import | What it does |
| --- | --- |
| `call(ptr: i32, len: i32) -> i32` | Sends the request at `ptr..ptr+len` (UTF-8 JSON). Waits for Glyph's answer and returns its length in bytes. |
| `read(ptr: i32) -> i32` | Copies the pending message to `ptr` and returns its length. The pending message is the last answer, or the event being delivered. |
| `log(level: i32, ptr: i32, len: i32) -> i32` | Writes a line to Glyph's log. Levels: 0 debug, 1 info, 2 warn, 3 error. |

The module exports:

| Export | Required | Called |
| --- | --- | --- |
| `memory` | yes | none |
| `glyph_start()` | no | once, after the module was loaded |
| `glyph_event(len: i32)` | no | for each event; the event (JSON, `len` bytes) is pending: read it first |

Read the event before your first `call`: a call replaces the pending message
with its answer.

### Requests and answers

```json
{ "fn": "player.seek", "args": { "seconds": 42 } }
```

`args` is an object and may be left out. Every answer is one of:

```json
{ "ok": <value> }
{ "error": "what went wrong, in plain words" }
```

A function the plugin lacks the permission for answers with an error naming
the permission. Unknown functions answer `unknown function <name>`.

## Permissions

| Permission | Unlocks |
| --- | --- |
| *(none)* | `app.*`, `ui.*` (except search/artist navigation), `storage.*`, `timer.*`, the `ready`, `setting`, `action`, `menu` and `timer` events |
| `playback` | `player.*`, `queue.*`, the song in `ready`, the `track` and `playback` events |
| `library` | `library.*`, `lyrics.get`, `stats.get` |
| `search` | `search`, `ui.search`, `ui.open_artist` |
| `settings` | `settings.get`, `settings.set` |
| `network` | `net.fetch` to the hosts in the manifest's `network` list |
| `audio` | `audio.spectrum`, `audio.equalizer`, `audio.set_equalizer` |
| `lyrics_provider` | `lyrics.publish` |
| `songs` | `songs.*` (song details, marks and rules for songs in lists), the `songs_shown` event. Needs `"min_app": "0.16.0"`. |
| `downloads` | `library.download` (save songs and playlists for offline listening). Needs `"min_app": "0.16.2"`. |

## Songs

Functions and events describe songs like this:

```json
{
  "ref": "YouTube:dQw4w9WgXcQ",
  "title": "Song",
  "artist": "Artist",
  "album": "Album",
  "duration_s": 213,
  "explicit": false,
  "liked": true,
  "downloaded": true,
  "cover": "https://…/cover.jpg",
  "source": "YouTube",
  "isrc": "USRC17607839",
  "link": "https://…"
}
```

`downloaded` is `true` when the song is saved on this device. `downloading` is
there only while it downloads: a number from 0 to 1, or `null` while the size
is not known yet. `cover`, `source`, `isrc` and `link` are empty when Glyph
does not know them. These fields need Glyph 0.16.0.

`ref` (source and id; treat it as an opaque string) names the song in later calls (`player.play_song`, `queue.add`,
`library.add_to_playlist`, …). Any song an answer or event mentioned can be
used by its `ref`, as can the current song, the queue, the library and the
last search results.

## App

| Function | Arguments | Answer |
| --- | --- | --- |
| `app.info` | none | `{ "version", "platform" ("windows", "macos", "linux", "android"), "lang", "theme", "plugin": { "id", "version" } }` |
| `app.text` | `key` | the text in Glyph's language: one of your `strings` (`<id>.…`) or one of Glyph's; the key itself when unknown |
| `app.now` | none | the time as Unix milliseconds |

## Your settings and the UI

Settings rows come from the manifest (see [Settings, menus and texts](settings-ui.md)).
Glyph keeps their values; your code reads and changes them.

| Function | Arguments | Answer |
| --- | --- | --- |
| `ui.get` | `id` | the row's value; for secret rows only `{ "configured": bool }` |
| `ui.values` | none | `{ "<id>": value }` for every non-secret toggle, slider, select and text row |
| `ui.set` | `id`, `value` | `null`. Sets a non-secret value as if the user did; sends no `setting` event. Sliders are clamped and snapped to their step. |
| `ui.update` | `id` and any of `label`, `desc`, `status`, `hidden`, `disabled`, `options` | `null`. Changes how a row looks until the plugin restarts. `status` is a second line under the label; `value` updates a progress row (0-1); credential controls cannot be patched; `options` replaces a select's options (`[{ "value", "label" }]`). |
| `ui.toast` | `text` (up to 200 characters), `error` (bool) | `null`. Shows `<plugin name>: text`. |
| `ui.open` | none | `null`. Opens your plugin's settings page. |
| `ui.search` | `query`, `filter` ("all", "tracks", "albums", "artists"), `run` (bool, default `true`) | `null`. Runs a search in Glyph, as if typed, and picks the filter. With a `filter` the full list opens, without one only the best matches show. With `run: false` it only fills the search field. `filter` and `run` need Glyph 0.16.2. |
| `ui.navigate` | `to`: "home", "search", "library", "now_playing", "queue", "lyrics", "stats", "releases", "liked", "recent", "downloads" or "playlist" (with `id`, one of the user's playlists) | `null`. Opens that page in Glyph. Needs Glyph 0.16.2. |
| `ui.slot` | `id` (one of your `slots`), `html` (64 KB at most; `null` empties it) | `null`. Shows your HTML in that slot, in a locked box. See [Slots](slots.md). Needs Glyph 0.16.2. |
| `ui.open_artist` | `name` | `null`. Opens the artist's page. |
| `ui.open_url` | `url` (https) | `null`. Glyph asks the user first, naming your plugin and the site; the link opens only if they say yes. |
| `ui.copy` | `text` (up to 10 000 characters) | `null`. Puts the text on the clipboard and shows a short note. |
| `ui.page` | `title`, `text`, `empty`, `rows` (500 at most), `html` (64 KB at most) | `null`. Fills your own page (manifest `page`). Each row: `id`, `title`, `subtitle`, `value`, `actions` (4 at most, `[{ "id", "label" }]`). Rows are plain text. `html` adds free content, see [Page HTML](#page-html). Pressing a button sends a `page` event. |
| `ui.open_page` | none | `null`. Opens your own page. |
| `ui.status` | `text`, or `{ "text", "icon", "color", "tip" }`; `null` or empty clears it | `null`. Sets what shows beside your title bar button: `text` looks like a tag (24 characters at most), `icon` is a Glyph icon name, `color` is `#rgb`, `#rrggbb`, `#rrggbbaa` or `"accent"`, `tip` (200 characters) shows on hover. Needs `"page": { "topbar": true }` in the manifest. |

### Page HTML

`ui.page` can show free content with `html`, for example
`"<h2>Now</h2><button data-action=\"refresh\">Refresh</button>"`. Glyph does
not use your HTML as it is. It reads it and writes it out again with safe
tags only (see [Song HTML](#song-html) for the idea). A page may use:

- the song tags: `span`, `div`, `b`, `i`, `u`, `s`, `em`, `strong`, `small`,
  `mark`, `sup`, `sub`, `br`, `img`
- and more: `p`, `h1` to `h4`, `ul`, `ol`, `li`, `hr`, `blockquote`, `code`, `pre`,
  `table`, `thead`, `tbody`, `tr`, `th`, `td`, `section`, `header`, `footer`,
  `button`

Attributes are the same as in song HTML, plus `data-action="id"` on any tag
(`a-z`, `0-9`, `_` and `-`). Clicking that tag sends your plugin a `page`
event: `{ "type": "page", "action": "id", "row": "" }`. At most 64 KB. Anything
not allowed (a `<script>`, a link, an `onclick`) is an error that `ui.page`
returns to your code.

## Storage and timers

Storage is a JSON object per plugin, kept in `<data>/plugins/<id>/storage.json`
(1 MiB at most). Timers send `timer` events.

| Function | Arguments | Answer |
| --- | --- | --- |
| `storage.get` | `key` | the value, or `null` |
| `storage.set` | `key` (1-200 characters), `value` (any JSON) | `null`, or an error when storage would exceed 1 MiB |
| `storage.delete` | `key` | `null` |
| `storage.keys` | none | `["key", …]` |
| `storage.clear` | none | `null` |
| `timer.set` | `id` (1-60 characters), `ms` (50 ms to 24 h, default 1000), `repeat` (bool; at least 250 ms) | `null`. A timer with the same `id` is replaced. 32 timers at most. |
| `timer.clear` | `id` | `null` |

## Playback · `playback`

| Function | Arguments | Answer |
| --- | --- | --- |
| `player.state` | none | `{ "song", "playing", "loading", "position_s", "duration_s", "volume" (0-100), "shuffle", "repeat" ("off", "all", "one"), "queue_length", "playing_from" }` |
| `player.play` | none | starts or resumes |
| `player.pause` | none | pauses |
| `player.toggle` | none | play / pause |
| `player.next` | none | next song |
| `player.previous` | none | previous song |
| `player.seek` | `seconds` | jumps in the current song |
| `player.volume` | `volume` (0-100) | sets the volume |
| `player.shuffle` | `on` (bool), `style` ("random", "smart") | |
| `player.repeat` | `mode` ("off", "all", "one") | |
| `player.play_song` | `ref`, or `query` (plays the best hit) | `{ "playing": song }` |
| `player.play_artist` | `name`, `shuffle` | plays up to 40 songs by the artist |
| `queue.get` | none | `{ "up_next": [song], "next_from", "later": [song] (50 at most), "total" }` |
| `queue.add` | `ref` or `query`, `next` (bool: play next instead of last) | `{ "queued": song, "next" }` |
| `queue.remove` | `index` | removes one upcoming song, zero-based |
| `queue.move` | `from`, `to` | reorders upcoming songs, zero-based |
| `queue.play_next` | `ref` or `refs` (100 at most); none: the playing song | `{ "added" }`. Puts the songs right after the playing one, without searching. Needs Glyph 0.16.2. |
| `player.radio` | `ref` (none: the playing song), or `artist` (a name), or `playlist` (one of the user's playlist ids) | `null`. Starts a radio of similar songs, like Glyph's own *Start radio*. Needs Glyph 0.16.2. |
| `player.skip` | `rules`: `{ "artists": [name], "words": [text], "refs": [ref], "min_s", "max_s", "explicit" }`, or `null` to clear | `null`. Glyph skips matching songs by itself as they come up and shows a short note naming your plugin. Rules stay until the plugin stops; also allowed during a Jam, but only act outside one. |

## Search · `search`

| Function | Arguments | Answer |
| --- | --- | --- |
| `search` | `query`, `limit` (1-50, default 10) | `{ "songs": [song] }`, best first, filtered like Glyph's own search. Takes up to 10 seconds. |

## Library · `library`

| Function | Arguments | Answer |
| --- | --- | --- |
| `library.playlists` | none | `{ "playlists": [{ "id", "name", "songs" }] }`; the first is `liked` |
| `library.playlist` | `id` (`liked`, `recent` or a playlist id) | `{ "id", "name", "songs": [song] (500 at most), "total" }` |
| `library.play_playlist` | `id`, `shuffle` | |
| `library.create_playlist` | `name`, `refs` (optional) | `{ "id", "name", "songs" }` |
| `library.rename_playlist` | `id`, `name` | `{ "id", "name" }` |
| `library.delete_playlist` | `id` | |
| `library.add_to_playlist` | `id`, `refs` | |
| `library.remove_from_playlist` | `id`, `index`, or `indexes` (a list) | `{ "removed" }` with `indexes` |
| `library.move_in_playlist` | `id`, `from`, `to` | moves one song, zero-based; own playlists only |
| `library.dedupe_playlist` | `id` | `{ "removed" }`. Removes songs that are in the playlist twice. |
| `library.sort_playlist` | `id`, `by` ("title", "artist", "album", "duration", "added"), `desc` (bool) | sorts the playlist; own playlists only |

## Downloads · `downloads`

| Function | Arguments | Answer |
| --- | --- | --- |
| `library.download` | `ref` or `refs` (500 at most), or `playlist` (one of the user's playlist ids); none: the playing song | `{ "started" }`: how many songs started saving (songs already saved are skipped). Saves them for offline listening, like the user's own *Download*; the downloads show in Glyph as usual and the user can cancel them. Needs Glyph 0.16.2. |
| `library.like` / `library.unlike` | `ref` (default: the current song) | `{ "song", "liked" }` |
| `lyrics.get` | none | `{ "title", "artist", "source", "lyrics" }` of the current song |
| `stats.get` | `range` ("this_month", "last_month", "year", "all") | `{ "minutes", "plays", "skips", "top_artists": [{ "artist", "minutes", "plays" }], "top_songs": [{ "title", "artist", "minutes", "plays" }] }`; an error while statistics are off |

## Settings · `settings`

Glyph's settings in the same sections as a settings file (Settings › Backup &
share) and account sync: never API keys, passwords, the server address or
values that belong to one device.

| Function | Arguments | Answer |
| --- | --- | --- |
| `settings.get` | `section` (optional) | all sections, or one |
| `settings.set` | `section`, `value` | `{ "changed" }`. `value`'s fields replace the section's fields (shallow); the rest stays. Applied at once, saved and synced like a change by hand. |

| Section | Fields (examples) |
| --- | --- |
| `general` | `language` ("" = system, "en", "de", …) |
| `providers` | `enabled`, `priority`, `youtube_daily_searches` |
| `visuals` | `intensity`, `music_reactivity`, `ascii_covers`, `startup_animation`, `ascii_effects`, `theme` ("ember", "plugin:<id>", …), `throttle_unfocused`, `inline_tips` (true: setting explanations show as small text under the label on desktop too, instead of an (i) you hover) |
| `audio` | `crossfade_s`, `quality`, `download_quality`, `level`, `normalize`, `hide_explicit`, `eq_enabled`, `eq_preset`, `eq_gains` (10 values, -12 to 12 dB) |
| `playback`, `player`, `lists`, `stats`, `integrations`, `updates` | as in a settings file |
| `eq_presets` | the user's own equalizer presets |

`settings.get` can read the shareable sections above. `settings.set` may write
only `general`, `visuals`, `audio`, `playback`, `player`, `lists` and
`eq_presets`. Provider, integration, statistics/privacy, update and server
policy cannot be changed by plugins.

## Network · `network`

| Function | Arguments | Answer |
| --- | --- | --- |
| `net.fetch` | `url`, `method` (GET, POST, PUT, PATCH, DELETE, HEAD; default GET), `headers` (`{ "name": "value" }`), `body` (text) or `json` (any JSON, sent with `content-type: application/json`) | `{ "status", "headers": { … }, "body" }` (text) |

- HTTPS only, port 443, no URL user information or fragments. Only hosts from
  the manifest's `network` list are eligible
  (`*.example.com` covers `example.com` and every subdomain).
- Redirects are not followed: a 3xx comes back as it is, so a redirect can't
  lead to a host the plugin may not contact.
- DNS answers must all be public addresses and are pinned into the HTTP
  connection. Private, loopback, link-local and reserved addresses are blocked.
  Glyph's public and configured server hosts, and their resolved addresses,
  are blocked too. Environment proxies are disabled.
- No inherited account tokens, cookies, server bearers or provider keys.
  Reserved identity and transport headers are refused. Explicit plugin-owned
  Authorization headers are allowed.
- Up to 20 seconds for HTTP (DNS checks have separate timeouts), 4 MiB per
  answer. Disabling the plugin cancels its network operation.
- `credentials` can inject this plugin's declared secret fields into `query`
  or `headers`; see [Services and keys](services.md).
- Requests come from the user's device with the user agent
  `Glyph/<version> (plugin)`; no cookies are kept.

## Mark songs · `songs`

Plugins with the `songs` permission can read the details of songs in Glyph's
lists and change how songs look there: a badge on the cover, a tag next to the
title, their own text, a colour, or hide the song. Needs `"min_app": "0.16.0"`.

| Function | Arguments | Answer |
| --- | --- | --- |
| `songs.info` | `ref`, or `refs` (a list, 500 at most) | for `ref`: the [song](#songs), or `null` when Glyph does not know it; for `refs`: `{ "songs": [song or null] }`. Glyph knows the songs it showed or played lately. |
| `songs.shown` | none | `{ "songs": [song] }`: the songs Glyph showed last |
| `songs.mark` | `ref` or `refs`, and `deco` | `null`. Puts a [decoration](#decorations) on those songs. `deco: null` takes it away again. Up to 5000 marked songs per plugin. |
| `songs.rules` | `rules`: `[{ "when", "deco" }]` (50 at most), or `null` to clear them | `null`. Marks every song that fits a rule, now and later. |
| `songs.clear` | none | `null`. Removes all your marks and rules. |

In a script: `glyph.songs.info(ref)`, `glyph.songs.mark([ref1, ref2], deco)`,
`glyph.songs.rules([…])` and `glyph.onSongs(f)`.

Glyph tells you which songs are on screen with the `songs_shown` event
(see [Events](#events)). Marks stay until your plugin stops; marks for songs
that are not on screen yet wait until they show up.

### Rules

A rule is `{ "when": {…}, "deco": {…} }`. Every part of `when` you give must
fit for the rule to apply. Words and names are compared without caring about
upper and lower case.

| `when` | Fits a song that … |
| --- | --- |
| `downloaded`, `liked`, `explicit`, `playing` (true or false) | is, or is not, downloaded, liked, explicit, playing now |
| `artists` (a list, 500 at most) | is by one of these artists |
| `words` (100 at most) | has one of these words in its title |
| `albums` (200 at most) | is on one of these albums |
| `refs` (5000 at most) | is one of these songs |
| `min_s`, `max_s` (seconds, up to 86 400) | is at least / at most this long |

### Decorations

`deco` is an object with any of these. Anything else is an error.

| Field | Does |
| --- | --- |
| `badge` | a mark on the cover: a text of up to 12 characters, or `{ "text", "icon", "color", "background", "at" }`. `at` is `top-left`, `top-right` (default), `bottom-left` or `bottom-right`. |
| `tag` | a mark next to the title: a text of up to 24 characters, or `{ "text", "icon", "color", "background" }` |
| `title`, `subtitle` | shown instead of the title, or instead of the artist line (200 characters at most) |
| `dim` | `true` fades the row |
| `hide` | `true` leaves the song out of lists |
| `tint` | a colour: a thin line on the left of the row |
| `class` | up to 10 CSS class names (`a-z`, `0-9`, `_`, `-`) for your plugin's style sheet |
| `html` | `{ "cover", "row", "title" }`: small pieces of HTML (4000 characters each), see [Song HTML](#song-html) |

Colours are `#rgb`, `#rrggbb`, `#rrggbbaa` or `"accent"` (Glyph's accent).
Icons are Glyph icon names, or ones your look adds with `look.icons`. A badge or
tag needs a text or an icon.

### Song HTML

HTML in a decoration (and on a page) is never used as written. Glyph reads it
and writes it out again, with these safe tags only: `span`, `div`, `b`, `i`,
`u`, `s`, `em`, `strong`, `small`, `mark`, `sup`, `sub`, `br`, `img`.

| Attribute | Rule |
| --- | --- |
| `class`, `title` | as in a decoration; `title` and `alt` up to 200 characters |
| `style` | at most 500 characters, with no `url()`, `@`, braces or escapes |
| `img`: `src` | must be one of your look's `assets` (a picture) |
| `img`: `alt`, `width`, `height` | `width` and `height` up to 512 |

Anything else (another tag, `onclick`, a link, a picture from the web) is an
error returned to your code. The HTML is drawn inside a box that is clipped, so
it cannot cover anything outside the cover or the row.

## Events

Every event has a `type`:

| Event | Fields | When |
| --- | --- | --- |
| `ready` | `settings` (`{ id: value }` as stored), `song`, `playing` (with `playback`), `lang` | right after `glyph_start` |
| `track` | `song` (or `null`) | the current song changed · `playback` |
| `playback` | `playing` | playback started or paused · `playback` |
| `setting` | `id`, `value` | the user changed a non-secret settings row |
| `credential` | `id`, `configured` | the user saved or removed a secret; never includes its value |
| `action` | `id` | the user pressed one of your buttons |
| `track_end` | `song`, `reason` ("finished", "skipped"), `played_s`, `duration_s` | a song stopped playing, just before `track` · `playback` |
| `skipped` | `song`, `rule` ("artist", "word", "ref", "length", "explicit") | Glyph skipped a song because of your `player.skip` rules |
| `queue` | `total` | the queue changed · `playback` |
| `like` | `song`, `liked` | a song was liked or unliked · `library` |
| `menu` | `id`, `menu`, and `song`, `playlist` (`{ "id", "name" }`), `artist` (`{ "name" }`) or `album` (`{ "title", "artist" }`) | the user picked one of your menu entries |
| `command` | `id` | the user ran one of your commands (quick search or its shortcut) |
| `page` | `action` (`"open"`, a button id, or the `data-action` of a tag in your page HTML), `row` (empty for `data-action`) | your page was opened, or a button or tag on it pressed |
| `songs_shown` | `songs` (up to 200) | a list shows songs · `songs` |
| `slot` | `id`, `action`, `value`, `values` | the user pressed an element with `data-action` in one of your [slots](slots.md) |
| `timer` | `id` | a timer is due |

New event types may come with new Glyph versions; ignore types you don't
know.

## Limits

| Limit | Value |
| --- | --- |
| module size | 16 MiB |
| memory | 64 MiB |
| work per `glyph_start` | about 4 billion instructions |
| work per event | about 1 billion instructions |
| sustained event processing | 50 ms per second per plugin, with 100 ms of burst credit |
| host operations per startup or event | 128, including reads, logs and rejected calls |
| failures in a row before the plugin stops | 3 |
| one request, answer or event | 4 MiB |
| wait for Glyph's answer | 20 s |
| storage | 1 MiB |
| timers | 32 |
| log lines kept for the detail view | 100 |
| running code plugins | 16 |
| queued events per plugin | 64 (new events dropped when full) |
| queued calls for the app | 128; up to 32 drained per poll |
| calls per second | 30 per plugin and 30 combined at the app gateway |
| service calls per minute | 12 per plugin and 12 combined at the app gateway |
| external requests per minute | 30 per plugin |

Glyph delays the next event when a plugin uses up its credit. Time waiting
for an app reply or a network request does not count. A single event may
use more than the credit, subject to its own execution limit. Timers may
therefore fire later than requested.

A stopped plugin shows the reason on its page and in its detail view;
switching it off and on, Reload (local plugins) or restarting Glyph starts it
again.

## Local audio · `audio`

- `audio.spectrum`: returns `{ "bands": [0..1, …], "playing": bool }` from
  Glyph's spectrum analyser. There are 32 bands. Poll with a timer; this is
  analysis data, not raw samples or an audio callback.
- `audio.equalizer`: returns `{ "enabled": bool, "gains": [10 values] }`.
- `audio.set_equalizer`: takes `enabled` and ten finite `gains`, each from
  -12 to +12 dB. Applies through Glyph's existing equalizer. Invalid values
  are refused. The change is saved like a manual equalizer change.

## Supply lyrics · `lyrics_provider`

Call `lyrics.publish` with the current song's `ref`, and `plain` and/or `lrc`
(text in LRC format). Ask for `playback` too to receive song events and refs.
Glyph attributes the candidate to your plugin, adds it to lyrics alternatives
and shows it when no other lyrics are selected. It is local, is not uploaded
to a server, and disappears when your code stops or the song changes.

Old song refs are refused. Text is limited to 128 KiB, 2000 timestamp tags,
4000 bytes per LRC line, 2000 expanded lines and timestamps within 24 hours.

## Server and remote-control boundary

There is no raw server, account, admin or MCP-call function. An explicit
allowlist selects host actions; arbitrary function names are refused before
forwarding. Queued calls carry a runtime generation so stopping or restarting
an extension revokes its previous calls.

Search, opening a search or artist, playing by query/artist and queue additions
share the service-call budget. Normal host actions may still make normal
server requests, with the same server authentication, account permissions,
IP/device/account quotas and bans as the app. A plugin does not get a quota
exception or access to server configuration. Those protections must remain
server-enforced even for a modified client. Plugins cannot control playback
or edit the queue during a Jam session.
