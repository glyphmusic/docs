# Changelog

## Unreleased

- iPhone and iPad: install the IPA with a sideload tool, with background playback and lock screen controls. The Web App on the Home Screen stays available.

## 0.12.7 - 2026-12-28

- Web player: explain background playback on iPhone, iPad and Android when signed in and without an account.
- Stats, Taste and server dashboard: note the share button that exports charts and top lists as pictures.
- Integrations: update Android Discord Direct mode for Discord's official Social SDK.

## 0.12.6 - 2026-12-25

- Importing playlists: links work for lists of any length in the apps and for up to 100 songs in the web player, and covers come along.
- What to do when songs do not play: r-dlp and yt-dlp are not part of the app download.
- Companion: how to read its request log, and when it uses WARP first.
- CLI: `glyph announce` sends a message to every app and `glyph links` changes the short links.
- Match the error code pages with Glyph 0.21.4.

## 0.12.5 - 2026-12-24

- Search: how results are ranked, how to find a certain version, and the best matches with **Show all**.
- New Home page: customizing Home, listening picks, Glyph charts, finding people and new releases.
- New Identify music page: name songs from a file, video link or recording, and what is sent to Shazam.
- New Notifications page: the bell, release reminders and the buttons at the top right.
- Explain smart playlists, the playlist check, earlier playlist versions, library views and the listening timeline.
- Explain pausing songs and artists, Audio Intelligence and the Drift buttons. Taste Match works without sharing your top songs.
- Cover Now Playing backgrounds, saved A-B loops, song info, cover zoom, Smart downloads and how the playback cache cleans up.
- Match the settings reference with the current settings. Cover account setup, blocking, supporter codes and taking part in Glyph charts.
- Correct the web player page: when a browser blocks YouTube, signed-in listeners get the song through the Glyph server.
- Correct the Android page: local music folders, Discord and Identify music work on phones.
- Public profiles can be opened without signing in. Explain who sees what and how to turn it off.
- Correct the privacy page: recently played, play counts and lyrics timing sync end-to-end encrypted. List Shazam, charts and playlist ratings.
- State that music downloads and YouTube audio through a server need a signed-in account.
- Add missing routes to the API reference and update the CLI, companion, plugin and contributor pages.
- Mark Glyph Browser as not released yet and remove links that do not work.

## 0.12.4 - 2026-12-22

- Document the shorter CLI commands, grouped help and plain output option in Server 0.19.0.
- Explain optional YouTube resolver downloads in Glyph 0.21.0.
- Update the appearance and AI assistant pages.

## 0.12.3 - 2026-12-20

- Document Stream Deck controls and the new Integrations and Settings options in Glyph 0.20.6.

## 0.12.2 - 2026-12-18

- Document Stats for nerds in Downloads and quality for Glyph 0.20.4.
- Explain that Video mode is now a beta setting under Settings > Appearance > Beta in Now Playing and the Settings reference.

## 0.12.1 - 2026-12-18

- Explain per-device sync choices, private listening, missing local songs, Liner imports and crossfade.
- Document Liquid Glass, Apple Music style, the phone mini player and Windows background playback in Glyph 0.20.3.
- Clarify Jam time limits and YouTube playback recovery in Server 0.18.0, including the optional Cloudflare One proxy in Companion 0.6.0.
- Fix plugin reference links and add Browser and Framework to the repository and release guides.

## 0.12.0 - 2026-12-17

- Explain playback recovery and the new storage, download, sync and network errors in Glyph 0.20.0.

## 0.11.14 - 2026-12-16

- Explain how to start private listening, what it excludes from history and statistics, and when it ends.

## 0.11.13 - 2026-12-16

- Explain how to add Android music folders, include subfolders and organize local music.
- Document how sidebar and player preferences interact with themes.

## 0.11.12 - 2026-12-15

- Explain follow requests and the Requests page under Settings › Account, mutual friends on profiles, and server-managed badges with custom pictures and avatar frames. The API reference lists the badge and follow-request routes.
- Note that the data saver uses the smallest normal AAC stream without a Glyph server.

## 0.11.11 - 2026-12-15

- Explain what you and a friend need for Taste Match, the checklist in the profile settings and sharing a match as a link.

## 0.11.10 - 2026-12-14

- Explain how to review playlist findings on desktop and phones, and update the preview Markdown renderer to Marked 18.4.1.

## 0.11.9 - 2026-12-14

- Correct the web player instructions for Glyph Drift and plugins, and show where to create a folder on a phone.

## 0.11.8 - 2026-12-13

- Add a quick start for Glyph Server CLI 0.17.0, shell completions, command search, account paging and JSON examples for scripts. Explain local, live and Worker config previews, offline diagnostics and safe input through stdin.
- Document owner-only deletion and self-service deletion, including follow cleanup, handle reservation and how to verify the account ID. Correct instructions for the Worker admin password, provider keys and companion checks.

## 0.11.7 - 2026-12-13

- App 0.18.4 and server 0.16.4: menus, dialogs and sliders work with the keyboard (Shortcuts), search results stay when you open a song and go back, the background and loading effects run at 60 fps with full effects and 24 fps in performance mode (Appearance), the phone's Now Playing sheet opens faster, a smart playlist is created and edited in one dialog, the playlist check is a dialog, and plugin pages show how many accounts installed a plugin (Plugins). The server side of the plugin counts is explained there too.
- Plugin looks can follow scrolling and style the current song row and the active lyric line (Looks).
- Explain Taste Match, profile visibility and blocking in Glyph 0.18.3 with server 0.16.3.

- Explain how to transfer locally saved songs and shared links from Liner.

## 0.11.6 - 2026-12-12

- Glyph Browser 0.1.1 now has instructions for adding shortcuts, switching between web and music search and using tab menus.
- The API reference covers Deezer playlist search in Glyph server 0.15.10.

## 0.11.5 - 2026-12-10

- App 0.17.6 and server 0.15.6 (with r-dlp 0.3.1, which looks songs up concurrently): pending invites show in the People list of a shared playlist (Sharing), the quick Sound button next to the volume in Now Playing (Sound, Now Playing), notifications open what they are about (Settings reference, Android app), and the Now Playing background can be moving cover colors, the artist image or off (Now Playing).
- Settings search on the computer finds settings and flips simple on / off ones (Search and sources); a saved mix can be removed again from its page while it is unchanged (Taste).
- API reference: the new server routes (`/v1/search/pick`, the `/v1/community/*` charts and likes, `/v1/versions/*`, `/v1/tracks/availability`, `/v1/tracks/unavailable`, `/v1/artists/meta`, `/v1/taste/theme`), pending invites in `/v1/collab`, and `service_domain` in the native config.
- Plugins: `min_app` now names released versions (`0.16.0` instead of `0.15.5`, `0.16.2` instead of `0.16.1`) for icons, `page.topbar`, spacing, slots and the newer actions.

## 0.11.4 - 2026-12-09

- App 0.17.4 and server 0.15.4 with r-dlp 0.3.0: read and removed notifications follow the account and can be swiped away on the phone (Settings reference), the phone's Jam shows on a computer relaying it to Discord (Integrations), the 5.1 check is much faster through r-dlp (Sound, Privacy), and artist and profile section titles are bigger. On desktop the Sound menu, official versions, saving lyrics, taste export and import work again.
- Sound: new *Slowed, sped up and reverb* section for the Sound menu, its ready sounds, the saved sound per song and the real versions.

## 0.11.3 - 2026-12-09

- App 0.17.3: the notification center and per-kind notification settings (Settings reference, config file), and Discord on the phone and in the web player with *Relay from other devices* (Integrations).

## 0.11.2 - 2026-12-09

- Plainer punctuation everywhere (no long dashes); error code headings read like `AUTH: Sign-in & Devices`. Anchors stay the same.

## 0.11.1 - 2026-12-09

- App 0.17.1 and server 0.15.1: members of a playlist made together can rename and reorder it (Sharing), the new *Motion* setting (Appearance, Settings reference), the shared surround check for spatial audio (Sound, Privacy) and the new server routes (API).

## 0.11.0 - 2026-12-09

- App 0.17.0 and server 0.15.0: playlists made together, finding other people's playlists, spatial audio with real surround versions, and device limits per service.
- Sharing: *Playlists made together* (invite link or by name, who added each song, leaving) and *Find other people's playlists* in Search.
- Glyph Browser and Glyph ID have their own sections: browsing, tabs and the start page, Glyph ID and bookmark sync, Glyph Music handoff, the browser settings reference and troubleshooting (with the `GX-BRW-*` codes); account management on `id.glyph.my` and Sign in with Glyph (OAuth 2.1). Self-hosting has a *Subdomains and routing* page.
- Settings reference follows the new settings groups (Preferences, Account & connections, Library & data, Application) and has a Status section; the background picture blur starts at 40 % (Appearance, config file, where the `bg_dim` example is fixed too).
- Plugins › Test your plugin: *Screenshots and a searchable API* (Glyph's own MCP server has `plugin_api_search` and `screenshot` now, so an assistant can search everything a plugin can use and look at what it made inside the real app; `preview.mjs` and `api.mjs` do the same without the app, in the demo app and in CI, and `mcp.mjs` offers both and the validator as MCP tools), for people and AI assistants. Using Glyph › AI assistants lists the two new tools.
- Docs review: options that need the **Advanced** switch are marked on their pages; corrected the direct mode address (`server_url = "off"`), the *Playback & search* names, the Glyph Drift path, Wear OS and Google Play bundles (install page), the Taste file and time-of-day taste, the Listening now and top songs cards, profile badges and follows, the companion's HTTP/2 tunnel and hourly updater, and the new server routes and the `accounts badges` command.

- App 0.16.2: plugin content slots, expanded plugin controls, AI plugin API search and screenshots, moving cover backgrounds, word-by-word phone lyrics, phone library/search/navigation fixes, and many bug fixes. The AI assistants page documents the new tools.
- App 0.15.4: listening statistics are on by default now (*Settings › Playback › Content*). The statistics page, Glyph Drift, the Taste engine and tag rows, Skip songs that can't play, Search longer, Volume level, Play on MPD, Animations, the Sources tab and the About support rows are marked **Advanced** in the settings reference, which says what needs the Advanced switch. Plugin pages sit above Glyph's own sidebar entries.
- App 0.15.4: plugins can be a plain JavaScript file (`main.js`, no build step, see Scripts), add commands to the quick search with shortcuts, menu entries for playlists, artists and albums, their own sidebar page, skip rules (`player.skip`), playlist sort and remove duplicates, `ui.open_url` and `ui.copy`, and new events (track end, queue, like, skipped, command, page). The *Rules* plugin by the Glyph team is the first full example. Plugin manifest: `commands`, `page`, `menus` with `menu`, and `min_app` "0.15.4".
- Server: the plugin check page at glyph.my/plugins/check runs the plugin rules on a GitHub repo or a `glyph-plugin.json` and opens a pull request to list it.
- App 0.15.3 / server 0.13.3 (additions): playback pauses when the headphones or other output disconnect; *Listening now* and top artists have their own switches, and the profile section order is shared with other people.
- App 0.15.3 / server 0.13.3: profiles with following, badges, links, a "Listening now" card and a profile colour, link previews with the playlist's picture and theme colour, and the new Glyph mark.
- App 0.15.2 / server 0.13.2: word-synced lyrics from LyricsPlus, 0.1 s timing steps and the lyrics editor (Lyrics); the Feature guide, first-time hints and "You're all set" page (First steps, settings reference); background pictures that sync with the account and *Text contrast* (Appearance, privacy); the *Playback & search* choice, the Storage cache and *Clear cache*, ASCII covers in lists and Now Playing; dragging songs in the queue; swiping the player bar on phones; `/v1/sync/backgrounds/:name` in the API reference.
- App 0.15.0 / server 0.13.0: Android home screen widgets (Android app), *Sync across devices* for plugins (Plugins, settings reference, privacy) and the plugin sync routes `/v1/plugins/sync*` and `/v1/sync/plugins/:sha256` in the API reference.
- App 0.15.1 / server 0.13.1 / r-dlp 0.2.4 / companion: every error Glyph shows now has a short code (`GX-AREA-NNN`, for example `gx-play-012`). New Help > Error codes page listing all codes, what they mean and what to do; each help page links the codes of its area. The same catalog is served at `errors.glyph.my` (with `llms.txt`, `errors.json` and an MCP server), and AI assistants can look codes up with `error_lookup` and `error_search`.

- App 0.14.6: document `[data-part="list-glow"]` for plugin looks and installing local plugins from `.zip` files or via AI assistants (`check_own_plugin`, `install_own_plugin`).
- App 0.14.4: document Weekly Mix, day-stable Daily/theme mixes, and the updated Android "Play on afterwards" behaviour.
- App 0.14.3 / server 0.12.7: document server-saved AI assistant access per area (`/v1/mcp/access`) in the API reference and AI assistants guide.
- App 0.14.2: the "No connection" bar and offline sheet, and making folders on the phone (new Folders section in Library).
- App 0.14.0: library folders, "Good or not?", media player seek bar and buttons, 2 minute limit for playing on, and `radii` for plugin looks.
- Document "Pause when other apps play" and "Play on afterwards" (Android) in the settings reference.
- Plugins: app icon limits per system, "Add to home screen" on Android, the list of look parts that don't work, and corners that now also round covers.
- Describe the new first start (app 0.13.7): taste picker, first playlist, speed and colour, instead of the old welcome tour.
- Plugins: people can now solve a plugin conflict with "Use this one" on a plugin's page; Glyph remembers who wins.
- Plugins: document the look preview on a plugin's page, the "replaces your own settings" list, plugin conflicts (the plugin whose name comes first wins), corners that scale the whole interface, and that looks using 0.13.6 parts need `"min_app": "0.13.6"`.
- Add a page on Taste, Daily Mixes and Glyph Drift (app 0.13.4 and later), with the new Playback › Content settings, the taste profile page and what the server gets.
- Document music videos in Now Playing, the lyric line under the cover on phones, "Not the right one?" for wrong song versions, cancelling downloads, Quick jump and typo-tolerant search, library filter and sort, saving the queue as a playlist, the select bar for any list, batch transfers with TXT files, Send feedback (`Ctrl+Shift+F`, shake on phones) and the web player's install steps.
- Document the Server dashboard's Jam rooms, API blocks, per-device sign-out and profile reset, `glyph remote accounts reset-profile`, the new `/v1/match`, `/v1/video`, `/v1/taste` and `/v1/youtube/hint` routes, and the gentler pace limit for playlist imports.
- Fix settings paths that moved or never existed: mouse wheel steps (now About › Shortcuts), Support (under About), Profile, Security › Delete account and Recovery code, Equalizer, streaming quality; "True random" shuffle; shortcut names in the settings file.
- Add help for the black screen after starting 0.13.4.
- Add dedicated pages for the web player (`glyph.my/web`), the Android app (touch gestures, share sheet, notifications) and the repository architecture.
- Update the settings reference (Overview, Advanced switch, four Account tabs with Profile & storage, Notifications, Skip unplayable, Search longer, Performance, Animations, Introduction), AI assistants (Settings/Plugins permissions, active MCP sessions, web player), Sound (per-song volume levelling and bass boost), Sharing (shared links opening in the web player), config file, and self-hosting docs (R2 split, `web_dir`, `min_app_version`, new `/v1/*` routes).
- Replace outdated GPUI/Vulkan build and troubleshooting references with the current Tauri 2 + Svelte setup.
- Document saving a song to playlists from the heart, background pictures, and plugin looks that restyle the whole interface (new page: Looks, shortcut to Settings › Plugins).
- Document the share menu on phones, sending songs to Glyph, copied music links and "Open with Glyph" (app 0.12.9).
- The local docs preview shows the navigation like the site (group labels, sub-pages).
- Document new look fields for plugins: `app_icon` (own app icon), `font` with an own font file, and `mono` (app 0.13.6).
- Document the look fields `home`, `sidebar` and `tabs`: plugins can put parts of the home page, sidebar and phone tabs in order or hide them (app 0.13.6).
- Document the look fields `sidebar_position` (sidebar on the right) and `splash` (own startup animation) (app 0.13.6).
- Document plugin versions: `max_app` (newest Glyph a plugin works with, paused plugins), `changes` (what is new), earlier versions in the index and "Keep this version" (app 0.13.6).

## 0.10.0 - 2026-11-15

- Update playback help and settings reference for Sources settings, Glyph links when sharing, and audio behind short links.
- Update the AI assistants MCP tool permissions table.
- Add `SECURITY.md`, Dependabot config, and update the local docs preview server (`marked` 18).

## 0.9.0 - 2026-10-25

- Document local music folders, Zen mode, configurable shortcuts, player controls, download folders, equalizer bass and headroom, and appearance settings.
- Add a settings reference and a guide to asking AI assistants for help through the public documentation MCP server.
- Update account, privacy, device, search, lyrics and self-hosting documentation to match the app and server.


