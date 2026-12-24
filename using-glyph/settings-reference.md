---
description: Every page, tab and option in Glyph's settings, where it is and what it does.
---

# Settings reference

Open the settings with the gear at the bottom of the sidebar or `Ctrl+0`. The
search field at the top of the settings finds pages, tabs and single options;
picking an option jumps to it and lights it up. **More options** at the bottom
of a page reveals less common settings for that page only. Glyph remembers
which pages you expanded. Search opens hidden options for you.

Paths on this page are written like **Settings › Playback › Content ›
Shuffle**: page, tab (if the page has tabs), option. Options
marked *device* stay on this computer; other preferences can
[sync with your account](accounts.md#choose-what-syncs) and travel in
[shared settings](sharing.md).

The settings sidebar puts the pages in groups: **Overview** on top, then
*Preferences* (Playback, Equalizer, Appearance, Notifications), *Account &
connections* (Account, Server, Integrations), *Library & data* (Transfer music,
Backup & share, Cache & Storage) and *Application* (System, Plugins, Status,
About). This page follows the same order.

{% hint style="info" %}
**More options and Advanced:** Glyph keeps each page short. **More options** at
the bottom of a page opens that page's extra rows. The **Advanced** switch in the
settings sidebar opens all of them at once, and also shows the `Server` page, the
`Playback › Sources` tab, the statistics page and the permissions of AI
assistants. Rows marked **Advanced** below are one of these. The switch stays on
this device.
{% endhint %}

## Overview

A quick summary of the most used controls: your account, *Equalizer* and *Data
saver* switches, colour theme, text size, language, streaming quality, audio
output, *Normalize volume*, shuffle, radio, *Hide explicit songs*, and *Playback
& search* (with **Advanced** on, the *YouTube extractor* instead, on a
computer). The web player shows *Use YouTube* in place of the sound options.

## Playback

### General

Not in the web player.

| Option | What it does |
| --- | --- |
| Streaming quality | Auto, Low, Standard or High for songs that stream. See [Quality](downloads-and-quality.md#quality). |
| Playback & search | One choice for where searches, YouTube playback and recommendations run: *Glyph server* (fast, no API keys) or *This device* (direct and private). *Custom* shows when you set them apart. With **Advanced** on, each one is set on its own under *Sources* and *Content*. |
| Download quality | The same as streaming quality, for new downloads; High saves FLAC where the source has it. |
| Crossfade | 0 to 20 seconds of overlap, starting earlier if a song ends in several seconds of silence (not for the YouTube or SoundCloud players). |
| Normalize volume | Every song at the same loudness. |
| Audio output | The system default (follows when it changes) or a chosen device. *Device* |
| Network devices | Look for Chromecast, UPnP/DLNA, Sonos, MPD and AirPlay devices. See [Play on speakers and TVs](devices.md). *Device* |
| Volume level | Loud, Normal or Quiet overall. **Advanced.** |
| Play on MPD | Send songs to a Music Player Daemon; enter `host:port`. Not on phones. See [Sound](sound.md#play-on-another-computer-mpd). *Device* **Advanced.** |
| Sound | Mono, Stereo or Spatial. See [Sound](sound.md#mono-stereo-and-spatial). **Advanced.** |

### Content

| Option | What it does |
| --- | --- |
| Shuffle | *Smart* spreads artists and plays songs you just heard last; *True random* gives every order the same chance. |
| Pause when other apps play | Android only, on by default. Glyph pauses when another app starts playing sound, like a YouTube video or a voice message. |
| Hide explicit songs | Leaves out songs marked explicit and YouTube songs without a rating (**?**). |
| Radio when the queue ends | Keeps playing similar songs (needs Last.fm on the server or your own key). |
| Song suggestions | Shows *Recommended* songs under your playlists and on the home page. Off: no suggestions. |
| Music taste & Daily Mixes | Learns your taste from plays, replays, skips and likes for Home, Daily Mixes, radio and search. On by default. See [Taste](taste.md). |
| Your taste profile | Opens the **Your taste** page. |
| Private listening | *Off*, *Next song*, *30 min*, *1 hour*, *3 hours* or *Until I turn it off*. Nothing you play or search counts. Restarting Glyph ends it. See [Private listening](accounts.md#private-listening). *Device* |
| Hidden artists | Artists you hid with *Don't show this artist* (artist page menu); they do not show in search and radio. Show them again here. |
| Skip songs that can't play | Automatically skips a song that cannot be played instead of stopping (on by default). **Advanced.** |
| Play on afterwards | Android only, on by default. After a short sound (a voice message, a navigation prompt), Glyph plays on. After a video or a music app (like Spotify), and when the other sound played longer than 2 minutes, it stays paused until you press play. **Advanced.** |
| Media player buttons | Android only. Up to two extra buttons for the notification and lock screen: *Add to Liked Songs*, *Save for offline*, *Shuffle*, *Repeat* or *Playback speed*. **Advanced.** |
| Search longer | Tries more videos and alternate search wordings before marking a song as not found (app only). **Advanced.** |
| Listening statistics | On by default. Counts listening time, plays, top artists and songs; turning it off deletes them. The statistics page (menus and search) shows with **Advanced** on. See [Accounts, sync and stats](accounts.md#listening-stats). **Advanced.** |
| Glyph Drift (beta) | When the queue ends, Glyph picks more songs based on your taste. Available in the apps and the web player. Requires *Music taste & Daily Mixes*. Off by default. **Advanced.** See [Taste](taste.md#glyph-drift-beta). |
| Server-powered Taste engine | The Glyph server helps with recommendations and mixes (on by default). Off: everything stays on this device. **Advanced.** |
| Genre, mood & era tags | Looks up tags for your top artists, so mixes and your taste profile can group music by vibe. **Advanced.** |
| Taste file | Export your taste profile as a file, or import one. **Advanced.** |

### Sources

| Option | What it does |
| --- | --- |
| Online search via | *Glyph server* (default) or *This device*: who asks the online sources. Not about your own files: those are in [Local files](local-files.md). *Device* |
| YouTube playback | *Local* finds YouTube audio on this device, *Server* lets the Glyph server do it; when the server finds nothing, this device tries itself. Shows when you are signed in. *Device* |
| YouTube extractor | *r-dlp* (fast) or *yt-dlp*. Computer only. *Device* |
| r-dlp (optional) | **Install r-dlp** downloads it and checks it; later **Update r-dlp**. Glyph does not ship with it. Computer only. *Device* |
| yt-dlp (optional) | Install or update yt-dlp, see its version. Computer only. *Device* |
| Use YouTube and SoundCloud (web: Use YouTube) | Full songs from both. When YouTube audio cannot be loaded (signed out: when no other enabled source has the full song), and for SoundCloud, their official player plays them in the background (on Linux in the browser). Off: only the free sources and previews. |
| Use YouTube only | Playback and downloads always come from YouTube. Shows when you are signed in. *Device* |
| Audius, Jamendo, Internet Archive, Deezer | Switch each source on or off. |
| Source priority | Drag sources into the order Glyph prefers them. |

### Player

Not on phones. All *device*.

| Option | What it does |
| --- | --- |
| Lyrics in Now Playing | Lyrics next to the cover; `Ctrl+L` switches them too. |
| Keyboard shortcuts | Opens **About › Shortcuts**, where every shortcut can get any key and the mouse wheel steps are set. |

More in [Now Playing and the player bar](now-playing.md).

## Equalizer

| Option | What it does |
| --- | --- |
| Equalizer | On or off. Works on songs Glyph plays itself, not on the YouTube or SoundCloud players. |
| Bass | Extra bass below about 90 Hz, −12 to +12 dB. |
| Preset | Built-in presets (Bass Boost, Rock, Vocal, …) and the ones you saved. |
| Headroom | 0 to −12 dB before the equalizer, so boosts do not clip. **Advanced.** |
| Share | Copy or import a curve as a code, export or import a `.glyph-eq` file. **Advanced.** |
| The curve | Drag a point up or down (±12 dB); double-click a point to put it back to 0. **Advanced.** |
| Reset to flat · Delete preset · Save as preset | Below the curve. **Advanced.** |

More in [Sound](sound.md).

## Appearance

Three tabs: **General** for layout and visuals, **Home** for the home page and
**Beta** for [Video mode](now-playing.md#music-videos),
[Liquid Glass and Apple Music style](appearance.md#liquid-glass-and-apple-music-style).

### General

| Option | What it does |
| --- | --- |
| Language | Interface language; follows the system until you pick one. |
| Motion | *System* (follows the device), *Reduced* or *Normal*. *Device* |
| Sidebar / Profile button | Left or right for the sidebar on a computer, or for the profile button on phones. |
| Player | The desktop player bar at the bottom or top. Not on phones. |
| Always show connection quality | Keeps the signal bars at the top right. Otherwise they appear only when the connection is slow or lost. See [Notifications](notifications.md#buttons-at-the-top-right). *Device* |
| Always show playback mode | Shows where search and playback run, even in server mode. *Device* |
| Text size | Compact, Standard or Enlarged, with finer steps and *Reset*. *Device* |
| Background visualizer | *Automatic (per song)*, Beam, Band, Sunrise, Horizon, or **Solid** (with its own colour). |
| Colour theme | Accent and background colours; [plugins](plugins.md) add more. |
| Glow strength | How strongly the glow shows. |
| Music reaction | How strongly the glow moves with the music. |
| Background | Your own picture (or one from a plugin) instead of the glow, with *Darken*, *Blur* and *Text contrast* (Auto, Light or Dark). The selection syncs by default, see [Choose what syncs](accounts.md#choose-what-syncs). |
| Mini player | Bar or Card. Computer app only. |
| Show covers as ASCII art | Draws covers through the ASCII ramp, in lists, folders and Now Playing. |
| ASCII effects | Text and pictures decode in, placeholders shimmer. Off by default with reduced motion. |
| Performance | **Full effects** or **Performance mode** (lighter background and effects). *Device* |
| Now Playing background | What fills the full-screen player: *Off*, *Moving cover* (cover colours, the default) or *Artist image* (on phones *Cover fullscreen*). |
| Font | Figtree, Onest or Inter. **Advanced.** |
| Icons | *Filled* or *Outline*. **Advanced.** |
| Color at the top of lists | Tints the top of playlists, albums and mixes with their cover's colour. **Advanced.** |
| Cover accent color | Tints the mobile player and mini bar with the colour of the current cover. **Advanced.** |
| Save power in the background | Pause the glow and background videos while another window is active. On Windows, reduce memory use in the background. Music keeps playing. Not on phones. **Advanced.** |
| Startup animation | Light streams form the logo at start. **Advanced.** |
| Animations | **Graphics card (GPU)** or **Processor (CPU)** for the moving background, with *Try again* after a GPU fallback. *Device* **Advanced.** |

### Home

**Customize Home**: drag sections into your order and switch them on or off:
*Greeting*, *Quick access*, *New releases*, *Made for you*, *Your listening
picks*, *Recommended for you*, *Recently played*, *Glyph charts* and *Find
people*. Plugins can add sections. **Reset** restores the original layout.
**Show hidden releases again** brings back releases you hid. See [Home](home.md).

### Beta

| Option | What it does |
| --- | --- |
| Video mode | Music videos in Now Playing. Shows when you are signed in. Off by default. |
| Apple Music style | The wide music layout, with or without glass. Temporarily hides plugin styles and embedded panels. Not on phones. |
| Liquid Glass | Clear, Regular or Thick, with sliders for the look and movement of controls, including *Liquidity*. *Device* |

More in [Appearance](appearance.md).

## Notifications

All *device*. More in [Notifications](notifications.md).

| Option | What it does |
| --- | --- |
| Notify me: Invites and requests | When someone invites you to a playlist, wants to join your Jam or an AI assistant asks for access. |
| Notify me: Activity | New followers, friendships and people joining your shared playlist or Jam. |
| Notify me: New releases | When an artist you follow puts out something new. |
| Notify me: New Glyph version | When a new version of Glyph is ready. Not in the web player. |
| Notification bell | Show the bell at the top right with your notifications. |
| In the notification center | Choose which of the four kinds show in the list behind the bell. |

## Account

Signed out, this page signs you in or creates an account (browser, password,
passkey or a pairing code). Signed in, it has five tabs. See
[Accounts, sync and stats](accounts.md).

| Tab | Options |
| --- | --- |
| Overview | Sync status and *Sync now*, *Sign out*, *Set up account*, *Handle* (change once every 30 days), *Supporter code*, *Library & API keys* (encryption status), *Storage*, *Glyph links when sharing* (see [Sharing](sharing.md)) and *Count toward Glyph charts* (see [Accounts](accounts.md#glyph-charts)). |
| Profile | Profile picture, banner, profile colour and links, *Public profile*, *Follow requests*, *Taste match*, the profile sections (*Show top songs*, *Show what I'm listening to*, *Show top artists*, *Show recently played*, your playlists) and their order, *Blocked accounts*. See [Profile](accounts.md#profile). |
| Requests | Accept or decline follow requests and withdraw requests you sent. |
| Devices | *Pairing code* (approve a new device), every signed-in device with *Sign out*, *Sign out everywhere*, the device limit. With **Advanced** on, [Synced with your account](accounts.md#choose-what-syncs) lets this device keep its own settings by group. |
| Security | Set or change the password, add a passkey, make a recovery code, delete the account. These open in the browser. |

## Server

| Tab | Options |
| --- | --- |
| Connection | Server URL: empty for the public server, your own address, or `off` for [direct mode](direct-mode-and-keys.md). *Server access token*, when the server asks for one. *Test connection* and *Apply*. *Device* |
| API keys | YouTube, Jamendo, SoundCloud, Spotify (ID and secret) and Last.fm keys. Synced end-to-end encrypted. |
| Transparency | What the server you use can see, and warnings when it tries to read your data. See [Privacy](../privacy.md). |

## Integrations

Up to three tabs: **Discord**, **AI assistants** and **Stream Deck** (computer
app only). See [Integrations](integrations.md).

| Option | What it does |
| --- | --- |
| Discord Rich Presence | Shows the playing song in your Discord profile, with **Listen on Glyph** and **Download Glyph** buttons. |
| Connection (Discord) | On a computer: **Local Discord** (uses the installed Discord app) or **Direct** (uses a Discord token without the app). On phone and web: **Desktop relay** or **Direct**. |
| Discord account / Discord token | For **Direct**: *Sign in with Discord*, or paste a token. |
| Save token encrypted on server | Lets your other devices, such as the web player, use the same token. Needs a sign-in. |
| Relay from other devices | Computer only, on by default. Shows songs from your phone or other devices while this computer is idle. |
| Share Jam join button | Replaces **Listen on Glyph** with a **Join Jam** button while you are in a Jam. Off by default. |
| Discord application ID | Your own Discord app, for its name and pictures. **Advanced.** |
| AI assistants (MCP) | Lets assistants such as Claude control Glyph. Shows the address and token; with **Advanced** on also where it is reachable, the permissions and connected sessions. Through the server, the switch and permissions are the same on all your devices. See [AI assistants](ai-assistants.md). |
| Control with Stream Deck | Lets the Glyph plugin for Stream Deck on this computer show the song and control Glyph. Off by default. See [Stream Deck](integrations.md#stream-deck). *Device* |

## Transfer music

Bring a library over from Spotify, Liner, YouTube Music, SoundCloud, Deezer, Last.fm,
Apple Music or Bandcamp: by link, by copied songs, by playlist file (CSV,
JSON, M3U, XSPF, TXT) or by service. See [Transfer music](transfer-music.md).

## Backup & share

| Option | What it does |
| --- | --- |
| Copy as code | All shareable settings as one line of text. |
| Save as file | The same as a `.json` file. **Advanced.** |
| Paste a code · Open a file | Apply settings from a code or a file. *Open a file* is **Advanced.** |
| Previous settings | Undo the last import. |
| Reset the web player | Web player only. Deletes everything Glyph keeps in this browser and signs you out. What is synced to your account stays. |

API keys, the server address and *device* options are never included. See
[Sharing](sharing.md).

## Cache & Storage

| Option | What it does |
| --- | --- |
| Storage usage | Cache (covers, lyrics, search data, audio stream cache) and downloads, shown apart. *Clear cache* frees the cache and keeps your offline downloads. With **Advanced** on, tick single kinds to clear. |
| Open cache folder | Shows the folder in your file manager. Computer only. |
| Smart downloads | Saves up to 10 songs you played at least three times this month. May use mobile data. Pauses with data saver or statistics off. Keeps existing downloads. In the apps, when signed in or in direct mode. *Device* |
| Data saver | Small covers, home feeds at most every 12 hours, slower sync, one download at a time. *Device* |
| Download folder | Where downloads are saved; *Change…* moves them along, *Default* goes back to Glyph's folder. Computer only. *Device* |
| Local music folders | Opens [Local files](local-files.md). Computer only; on phones add folders in the Library. *Device* |
| Cache size limit | 250 MB to 10 GB or no limit. Older cache files go first; downloads are never removed by the limit. *Device* **Advanced.** |
| “Show in folder” after downloads | A button on the message of a finished download. Computer only. *Device* **Advanced.** |
| Delete all app data | Only while signed out, not in the web player. Glyph closes and deletes your local library, history, settings, plugins, downloads and cache. Original files in your music folders stay. |

More in [Downloads and audio quality](downloads-and-quality.md).

## System

Desktop only, all *device*.

| Option | What it does |
| --- | --- |
| Start with your computer | Opens Glyph when you sign in to the computer. |
| On autostart | *Window* opens Glyph as usual; *Background* waits in the system tray (macOS: hidden, open it from the Dock). **Advanced.** |
| Offer copied music links | When you copy a song or playlist link in another app, Glyph asks if it should add it. |

## Plugins

All *device*.

| Tab | Options |
| --- | --- |
| Installed | Your plugins: switch off, update, remove; *Update automatically*; the plugins folder for plugin makers. On a plugin's page, *Sync across devices* (signed in). |
| Browse | The catalog: *Listed* plugins and *Community* plugins from GitHub, with details before you install. |
| One tab per plugin | Settings a plugin adds. |

Plugins are made by other people; installing one is at your own risk. See
[Plugins](plugins.md).

## Status

Shows whether Glyph works right now: each part of Glyph with its state now
and over the last 24 hours, and *Open status page* for the full page.

## About

| Tab | Options |
| --- | --- |
| Version & updates | Version, *Check for updates*, *Install updates automatically* (new versions install in the background), *Show update window* (the small window when a new version is out; also turned off with *Don't show this again* in that window), Channel (**Stable** gets tested versions, **Latest** gets every new version first; **Advanced**), *Introduction* (reopen the welcome tour), *Feature guide* (a short tour of hidden tools: wrong song, lyrics sync, A-B loop and Zen Mode, taste mixes, Now Playing views, plugins and AI assistants, Jam and Connect), *Guided tooltips* (show the first-time hints on Home, Now Playing and playlists again), *Recent errors* (the last error codes, kept on this device only). The web player has no update rows; it has *Install as app* instead. See [Install and updates](../help/install-and-updates.md). |
| Support | *Send feedback* (a short note that opens a filled-in GitHub issue), *Shake to send feedback* (phones), Report a problem (GitHub), Docs, and with **Advanced** on: Copy diagnostic info (no keys, no personal data), GitHub repository, Data folder (desktop). |
| Shortcuts | Every keyboard shortcut and mouse gesture; click one to change its key. Also *Mouse wheel on the seek bar* (off, 1, 5, 10, 15 or 30 seconds per notch, default 5) and *Mouse wheel on the volume* (off, 1, 2, 5 or 10 % per notch, default 5). Desktop only, *device*. Both wheel rows are **Advanced**. See [Keyboard shortcuts](../getting-started/keyboard-shortcuts.md). |

## Only in the settings file

A few options exist only in `config.toml`, such as the number of parallel
downloads. See [Settings file](config-file.md).
