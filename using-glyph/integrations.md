---
description: System media controls, Discord, the mini player and more.
---

# Integrations

## System media controls

Glyph shows the current song in your system's media controls and reacts to media
keys.

| System | Where |
| --- | --- |
| Windows | media overlay, lock screen, taskbar buttons (like, previous, play, next) and the taskbar jump list (right-click: recently played songs, play/pause, next, previous) |
| macOS | Now Playing in Control Center |
| Linux | MPRIS, used by GNOME, KDE and most panels |
| Android | media notification and lock screen; choose the extra buttons under **Settings › Playback › Content › Media player buttons** (under **More options**) |

While Glyph is in the background, the window title follows the playing song.

## Discord

**Settings › Integrations › Discord Rich Presence** shows the song, artist,
album and cover in your Discord profile, along with **Listen on Glyph** and
**Download Glyph** buttons. Pausing clears the activity. On desktop you can choose **Local Discord** (uses
the locally installed Discord app, no token needed) or **Direct** (connects
directly to Discord with your Discord token, without needing the local Discord
app, at your own risk). While you are in a Jam, Discord shows that you are
in a Jam and how many people are listening; turn on **Share Jam join button** to
replace **Listen on Glyph** with a **Join Jam** button linking to your active
Jam. Builds that ship their own Discord application need nothing else;
otherwise enter an application ID from the
[Discord Developer Portal](https://discord.com/developers/applications). The
ID field shows with **Advanced** on.

On the phone and in the web player, Discord works too. By default the song goes
through Glyph on your computer (signed in to the same account, Discord open
there), so no token is needed. On the computer, **Relay from other devices**
(on by default) shows songs from your phone while the computer is idle or
paused. **Share Jam join button** is there on the phone too: with Desktop
relay, the computer shows your phone's Jam (and its **Join Jam** button when
this is on). **Direct** mode is also there: on Android it uses Discord's
official Social SDK with the installed Discord app (no user token needed), and
in the web player or on desktop you can paste a token at your own risk. You can
keep the token end-to-end encrypted in your Glyph account, so the web player can
use it without pasting it again.

## Stream Deck

Control Glyph with an Elgato Stream Deck on the same computer (Windows and
macOS). Turn on **Settings › Integrations › Stream Deck › Control with Stream
Deck**, then download
`glyph-<version>-stream-deck.streamDeckPlugin` from the
[Glyph releases](https://github.com/glyphmusic/apps/releases), open it and drag its keys onto your device: the playing
song with its cover, play and pause, next, previous, like, volume, mute, shuffle,
repeat, playlists and sound output. The sound output key switches between two
outputs you pick, such as speakers and headphones. Grey keys mean that Glyph is
closed or the switch is off. The plugin talks to Glyph directly on your
computer, not through the Glyph server.

## Mini player

A small window that stays on top. Right-click its button in the player bar to
open it as a **card** with a big cover or as a slim **bar**. The default style is
under **Settings › Appearance › General › Mini player**. Right-click the mini player
itself to switch between card and bar, or to close it.

## AI assistants

Assistants such as Claude can control Glyph through MCP. See
[AI assistants](ai-assistants.md).

## Music Player Daemon

Glyph can play on an MPD on another computer and act as its remote. See
[Sound](sound.md#play-on-another-computer-mpd).

## Last.fm

With a Last.fm key Glyph plays radio from similar songs, shows similar artists
and imports your loved tracks.
