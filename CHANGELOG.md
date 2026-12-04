# Changelog

## Unreleased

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
