---
description: Let AI assistants such as Claude control Glyph through MCP, locally or through the server.
---

# AI assistants (MCP)

Glyph includes a [Model Context Protocol](https://modelcontextprotocol.io) server,
so assistants such as Claude can control it: play, pause and skip, search,
manage the queue, create and edit playlists, like songs, read lyrics, download
songs (also on your other devices), start a Jam, change settings and more.
It is off until you turn it on under **Settings › Integrations › AI assistants**.

## What assistants may do

Under the same settings you choose, per area, whether assistants get
**None**, **Read** or **Write** (write includes read). The **Permissions** and
the list of **Connected sessions** show with **Advanced** on; until then the
new-install defaults below apply. The five areas are *Playback and search*,
*Playlists and likes*, *Cross-device settings*, *Listening statistics* (None or
Read) and *Plugins & themes* (not in the web player):

| Area | Read | Write |
| --- | --- | --- |
| Playback and search | what plays, the queue, recent songs, online/network devices, lyrics, search, recommendations, new releases, similar artists, albums, the Jam | play, pause, skip, seek, volume, shuffle, repeat, edit queue, start radio, sleep timer, switch or play on another device, play an album, start, join or leave a Jam, open a page in Glyph, mini player, rename a device, write lyrics |
| Playlists and likes | your playlists, followed artists, liked songs, saved albums, hidden artists, downloads | create, rename, delete and edit playlists (order, description, cover, copy, merge, remove doubles), like/unlike songs, follow/unfollow artists, save albums, hide artists, clear the history, download (also on another device), delete downloads, make share links |
| Cross-device settings | your Glyph settings, equalizer presets and how much space Glyph uses | change those settings, save or delete equalizer presets, clear the cache |
| Listening statistics | your statistics (when they are on) | - |
| Plugins & themes *(desktop)* | installed plugins, their settings and catalog details | switch plugins on or off, change their settings, check (`check_own_plugin`) and install (`install_own_plugin`) your own local plugins, and take a picture of the app (`screenshot`); this needs plugin access on |

New installs start with *Write* for playback and search and for settings, *Read*
for playlists and likes, and *None* for statistics and plugins. Assistants only
see the tools you allow, and Glyph refuses every other call, locally and through
the server. Song titles and lyrics come from other people; with *Read* for
playlists, text in a song title cannot make an assistant delete or change them.

## Tools

What an assistant can do, by area. It only sees the tools you allow.

**Playback and search**

* `now_playing`, `get_queue`, `recent_songs`, `get_lyrics`, `search`: what plays and what comes next.
* `play`, `pause`, `toggle_play`, `next`, `previous`, `seek`, `set_volume`, `set_shuffle`, `set_repeat`.
* `play_song`, `play_artist`, `play_playlist`, `play_album`, `queue_add`, `queue_remove`, `queue_move`, `queue_jump`, `queue_clear`.
* `start_radio`, `set_radio` (keep playing similar songs when the queue ends), `sleep_timer`.
* `get_recommendations`, `new_releases`, `similar_artists`, `get_album`: find music.
* `list_devices`, `play_on_device`, `select_device`, `rename_device`: your devices.
* `jam_status`, `jam_start`, `jam_join`, `jam_stop`, `jam_invite_link`: the [Jam](jam.md).
* `set_lyrics`: writes the lyrics of a song (plain, or timed per line or per word). They stay that song's lyrics and show right away. `get_lyrics` with `timed` gives the timed lyrics and the song length.
* `open_page`: opens a page in Glyph (home, search, library, a playlist, an artist, an album, a profile, settings). `mini_player`: shows or hides the mini player.

**Playlists and likes**

* `list_playlists`, `get_playlist`, `create_playlist`, `rename_playlist`, `delete_playlist`, `add_to_playlist`, `remove_from_playlist`.
* `move_in_playlist`, `set_playlist_details` (description and cover), `copy_playlist`, `merge_playlists`, `remove_duplicates`.
* `like`, `unlike`, `list_followed`, `follow_artist`.
* `list_saved_albums`, `save_album`, `list_hidden_artists`, `hide_artist`, `clear_history`.
* `list_downloads`, `download`, `download_on_device`, `delete_download`, `cancel_download`, `set_auto_download`: see [Downloads](downloads-and-quality.md). `download_on_device` waits for a device that is offline and starts there once it is back.
* `share_link`: a link to a song, playlist, album or artist.

**Settings**

* `get_settings` and `set_settings`: see the list below.
* `list_eq_presets`, `save_eq_preset`, `delete_eq_preset`: your own equalizer presets.
* `storage_info` and `clear_cache`: space Glyph uses; clearing never touches downloads.

**Listening statistics**: `listening_stats`. **Plugins**: `list_plugins`, `browse_plugins`, `install_plugin`, `check_own_plugin`, `install_own_plugin`, `uninstall_plugin`, `enable_plugin`. **Making a plugin**: `screenshot` gives a picture of Glyph as it shows now, after opening any page or the plugin's own page, its card or its settings.

### Settings an assistant can change

`get_settings` and `set_settings` use the same names, and every value is checked
before anything changes.

| Group | Settings |
| --- | --- |
| `general` | language |
| `appearance` | theme, glow shape and colour, glow strength, music response, ASCII covers and effects, start animation, background picture, its darkness and blur, text contrast, text size, colour behind lists |
| `audio` | quality, download quality, crossfade, loudness, normalize, hide explicit songs, equalizer, bass, headroom, audio channels (mono, stereo, spatial), data saver |
| `playback` | shuffle style, skip songs that cannot play, search longer, pause when another app plays, play on afterwards, phone media buttons |
| `player` | shuffle, repeat, queue panel, mini player style, lyrics, lyric line and cover colour |
| `recommendations` | music taste, help from the server, artist tags, Drift Radio, suggestion rows |
| `notifications` | which kinds pop up and which show behind the bell, and the bell itself |
| `plugins` | update plugins by themselves |
| `stats`, `sharing`, `integrations`, `providers`, `updates`, `lists` | statistics, Glyph links and profile sections, Discord, sources, updates, list order |

Most settings sync to all your devices. Text size, colour behind lists, audio
channels, data saver, the Now Playing options, suggestion rows, notifications
and plugin updates stay on the device that answers (`get_settings` lists them
under `this_device`). Device settings (output device, volume, download folder,
cache size, server address, shortcuts) and API keys are never shown or changed.

Five tools are always there, whatever the settings say. `plugin_api_search`
searches everything a plugin can use or change: manifest fields, permissions,
functions, events, look parts, style sheet hooks and variables, icon names,
Glyph's text keys and these docs. `docs_search` and `docs_read` look things up
in these docs (through the [docs MCP server](../getting-started/ask-an-ai.md)),
so an assistant can explain how something in Glyph works. `error_lookup` and
`error_search` explain Glyph's error codes. None of them reads anything of
yours.

## On this computer

Use this for an assistant on the same computer. Signed out, it is what you get
when you switch the server on. Signed in, Glyph picks *Through the server*; with
**Advanced** on, choose *On this computer*. The MCP server listens on `127.0.0.1`
only and needs a token. *Copy config* puts a ready `mcpServers` entry on your
clipboard:

```json
{
  "mcpServers": {
    "glyph": {
      "type": "http",
      "url": "http://127.0.0.1:39571/mcp",
      "headers": { "Authorization": "Bearer <token>" }
    }
  }
}
```

*New token* (with **Advanced** on) makes the old one stop working. Phones only
work through the server.

## Through the server

For assistants that run elsewhere (for example in the browser), use *Through
the server*. You need to be signed in, and Glyph (the desktop app, the phone app
or the [web player](web-player.md)) must be open.

1. Add the server's MCP address (shown in the settings, e.g.
   `https://api.glyph.my/mcp`) to your assistant.
2. The assistant opens the OAuth consent page. Click **Approve in Glyph ID**
   (`https://id.glyph.my/#oauth=<id>`), use **Or approve in Glyph Web**
   (`/web/#mcp-connect=<id>`), or enter your `@handle` to confirm on a signed-in device.
3. Verify that the shown code matches the consent page, then click **Allow**.

You can also toggle server-relayed MCP access, create named manual bearer tokens,
and rename or revoke **active MCP sessions** either in Glyph's settings or anytime
at **[id.glyph.my](https://id.glyph.my)** (see [Glyph ID: Account management](../glyph-id/account-management.md) and [Sign in with Glyph (OAuth 2.1)](../glyph-id/oauth.md)).

In this mode the access choices (none, read, read and change) are saved on
the server, so they are the same on all your devices, the phone app included.
The server also refuses calls they do not allow.

The server only relays calls to your running app; it never sees your library.
New tools need a server that knows them: if an assistant says a tool is
unknown through the server, the server needs an update; on this computer they
work right away.
Server owners can turn this off with `glyph mcp off`.

## Related error codes

See [Error codes: AI Assistants (MCP)](../help/error-codes.md#mcp-ai-assistants-mcp) (`GX-MCP-*`), including [`gx-mcp-001`](../help/error-codes.md#gx-mcp-001) (origin not allowed), [`gx-mcp-002`](../help/error-codes.md#gx-mcp-002) (invalid bearer token), [`gx-mcp-006`](../help/error-codes.md#gx-mcp-006) (tool permission denied), [`gx-mcp-007`](../help/error-codes.md#gx-mcp-007) (relay timeout), and [`gx-mcp-010`](../help/error-codes.md#gx-mcp-010) (OAuth error). Machine-readable list: [errors.glyph.my/area/mcp](https://errors.glyph.my/area/mcp).
