---
description: Where config.toml lives, options that exist only in the file, and settings backup.
---

# Settings file

Glyph stores most settings in `config.toml`. Some interface preferences,
including Liquid Glass and Apple Music style, use local app storage instead.

| System | Path |
| --- | --- |
| Windows | `%APPDATA%\glyph\config.toml` |
| macOS | `~/Library/Application Support/glyph/config.toml` |
| Linux | `~/.config/glyph/config.toml` |

Environment variables such as `GLYPH_SERVER_URL` override the file and are
never written back. `GLYPH_CONFIG` points Glyph to another settings file. Some
options exist only in the file:

```toml
[audio]
download_parallelism = 5   # 1..10
download_adaptive = true   # follow your connection speed
```

Shortcuts, mouse wheel steps, text size, performance and animation modes,
notification preferences, saved A-B loop sections, music folders and the
download folder stay on the device where you set them.

When signed in, the background selection, darkening, blur and text contrast
sync by default. You can [keep them local](accounts.md#choose-what-syncs).
Uploaded pictures count toward account storage.

```toml
[visuals]
glow_shape = ""            # "", "strahl", "band", "sonnenaufgang", "horizont", "solid"
solid_color = ""           # hex colour for "solid" background, empty = theme default
performance_mode = false   # lighter background and effects on this device
render_mode = "gpu"        # "gpu" or "cpu"
bg_image = ""              # chosen background picture id, empty = glow
bg_dim = 0.35              # darken background picture (0.0 .. 0.9)
bg_blur = 0.4              # blur background picture (0.0 .. 1.0)

[notifications]            # "notify me" (phone notification or pop-up)
app_updates = true
new_releases = true
invites = true
activity = true            # new followers, friends and people joining you
bell = true               # bell at the top right
center_invites = true     # what shows in the notification center
center_activity = true
center_releases = true
center_updates = true

[ui]
wheel_seek_s = 5          # seek bar: seconds per wheel notch, 0 = off
wheel_volume_pct = 5      # volume: percent per wheel notch, 0 = off
np_lyrics = true          # lyrics next to the cover in Now Playing
np_bg = "cover"           # Now Playing background: "cover", "artist" or "off"
np_lyric_line = true      # phones: lyric line under the cover
shake_feedback = true     # phones: shake to send feedback
reveal_downloads = true   # "Show in folder" after a download
text_scale = 1.0          # 0.9 .. 1.3

[ui.keys]                 # changed shortcuts; "" = no key
zen = "f11"
download = ""

[updates]
auto_install = false       # install new versions automatically
channel = "stable"         # "stable" or "prerelease" (Latest)

[taste]                    # see Taste, Daily Mixes and Drift
enabled = true
server_collab = true       # false = taste only on this device
metadata_enrichment = true
drift_radio = false        # Glyph Drift (beta)

[local]
folders = ["D:/Music"]    # Library > Local files

[storage]
download_dir = "D:/Music/Glyph"   # empty = Glyph's data folder
```

Shortcut names: `play`, `seek_back`, `seek_forward`, `prev`, `next`,
`volume_up`, `volume_down`, `mute`, `like`, `shuffle`, `repeat`, `download`,
`loop_start`, `loop_end`, `loop_clear`, `search`, `lyrics`, `zen`, `queue`,
`settings`, `plugins`, `feedback`, `quit`. Keys are written like
`ctrl-shift-z`, `alt-1`, `f11` or `space`; change them more easily under **Settings › About › Shortcuts**.

`server_url = "off"` switches to direct mode (an empty address means the public
Glyph server): the app asks the sources itself
with your own API keys. See
[config.example.toml](https://github.com/glyphmusic/apps/blob/main/config.example.toml)
for every option.

`service_domain` (empty = `glyph.my`) is the site every link in the app points
to: About, Support, the download and docs links, share links and the update
check (`glyph.my/x`, `glyph.my/issues`, `glyph.my/updates/music`, ...). That
site decides where each link leads, so a link can change without a new app
version. It is separate from `server_url` and can only be changed in this
file; the environment variable `GLYPH_SERVICE_DOMAIN` overrides it.

## Backup and sharing

**Settings › Backup & share** copies your settings as one line of text or a
file, and applies someone else's. API keys, the server address and device
specific options (audio output, folders) are never included.
