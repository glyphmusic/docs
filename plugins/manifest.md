---
description: Every field of glyph-plugin.json, every rule Glyph checks, and the messages you get when one is broken.
---

# Manifest reference

`glyph-plugin.json` describes a plugin. For a theme, and for an extension
without code, it *is* the plugin: Glyph needs nothing else. Extensions with
code add one `.js` or `.wasm` file. A **plugin** (kind `plugin`) can do the
work of a theme and an extension in one file, and a **bundle** installs
several plugins together. This page lists every field and every rule. The same rules
run in Glyph, on glyph.my/plugins, in the index CI and in `validate.mjs`, so a
file that passes one passes all.

## A complete example

```json
{
  "$schema": "https://raw.githubusercontent.com/glyphmusic/plugins/main/schema/glyph-plugin.schema.json",
  "schema": 1,
  "id": "midnight-coral",
  "name": "Midnight Coral",
  "version": "1.2.0",
  "author": "your-name",
  "description": "Coral accent on a deep blue glow.",
  "license": "MIT",
  "min_app": "0.7.0",
  "kind": "theme",
  "theme": {
    "accent": "#ff7a6b",
    "glow": ["#06103a", "#2a4fd6", "#ff9b8a"],
    "base": "#020308"
  }
}
```

The smallest valid theme:

```json
{ "id": "coral", "name": "Coral", "version": "1.0.0", "kind": "theme", "theme": { "accent": "#ff7a6b" } }
```

An extension with code (fields explained under [Extension fields](#extension-fields)):

```json
{
  "schema": 2,
  "id": "lastfm-scrobbler",
  "name": "Last.fm Scrobbler",
  "version": "1.0.0",
  "author": "your-name",
  "kind": "extension",
  "main": "plugin.wasm",
  "permissions": ["playback", "network"],
  "network": ["ws.audioscrobbler.com"],
  "settings": [
    { "id": "account", "title": "Last.fm", "items": [
      { "id": "user", "type": "text", "label": "User name" },
      { "id": "connect", "type": "button", "label": "Account", "caption": "Connect" }
    ] }
  ],
  "menus": [ { "id": "love", "label": "Love on Last.fm" } ],
  "strings": { "en": { "lastfm-scrobbler.done": "Scrobbled {title}" } }
}
```

A plugin that brings colours, a look and code in one manifest (needs
`"schema": 3`):

```json
{
  "schema": 3,
  "id": "saved-badge",
  "name": "Saved Badge",
  "version": "1.0.0",
  "author": "your-name",
  "min_app": "0.16.0",
  "kind": "plugin",
  "icon": "icon.png",
  "theme": { "accent": "#ff7a6b" },
  "look": { "spacing": 0.85 },
  "main": "main.js",
  "permissions": ["songs"],
  "page": { "title": "Saved", "topbar": true, "icon": "download" }
}
```

A bundle:

```json
{
  "schema": 3,
  "id": "starter-pack",
  "name": "Starter Pack",
  "version": "1.0.0",
  "min_app": "0.16.0",
  "kind": "bundle",
  "bundle": [{ "id": "sakura" }, { "id": "glyph-rules", "repo": "glyphmusic/plugins" }]
}
```

## File

| Rule | |
| --- | --- |
| Name | exactly `glyph-plugin.json` |
| Place | the root of the repository. Listed plugins may live in a folder; the index entry names it in `path`. |
| Format | one JSON object, UTF-8 |
| Size | at most 256 KiB |
| Unknown fields | ignored. That keeps old Glyph versions working with manifests written for newer ones. |

## Fields

### `$schema`

Optional, ignored by Glyph. Points editors to the JSON Schema, so VS Code and
others complete field names and underline mistakes while you type:

```
https://raw.githubusercontent.com/glyphmusic/plugins/main/schema/glyph-plugin.schema.json
```

### `schema`

Optional, default `1`. The version of the manifest format: `1` for themes,
`2` for extensions (a theme may say `2` too), `3` for the kinds `plugin` and
`bundle`. Glyph shows a manifest with a higher number as **Needs a newer
Glyph** instead of failing; Glyph versions before extensions do the same with
`2`. `0` is invalid.

### `id`

Required. Your plugin's permanent name.

- 2 to 40 characters
- lowercase `a-z`, digits `0-9` and `-`
- no dash at the start or end, no two dashes in a row
- not `change-me` (the template's placeholder)
- unique across all plugins

| Valid | Invalid | Why |
| --- | --- | --- |
| `midnight-coral` | `Midnight-Coral` | upper case |
| `lo-fi-2` | `lo_fi` | underscore |
| `ab` | `a` | too short |
| `neon-90s` | `-neon` | dash at the start |
| | `neon--90s` | two dashes |

The id is used as the folder name on disk (`<data>/plugins/<id>/`), in the
theme setting (`plugin:<id>`), in links (`glyph.my/plugins/<id>`,
`glyph://plugin/<id>`) and for updates. **Don't change it after publishing**:
Glyph would treat the new id as a different plugin, and people who have the
old one would never get updates.

Ids are unique per catalog. If two plugins use the same id, a listed one wins
over a community one, and among community plugins the one with more stars
wins. The other doesn't show up. Pick a specific id.

### `name`

Required. What people see: 1 to 40 characters, any language, emoji allowed.
You can change it in an update.

### `version`

Required. A [semantic version](https://semver.org): `MAJOR.MINOR.PATCH`, such
as `1.0.0`, `1.4.2` or `2.0.0-beta.1`. No leading `v`, no leading zeros
(`1.02.0` is invalid).

Glyph compares versions to find updates: an installed plugin updates when the
same repository publishes a **higher** version. `1.10.0` is higher than
`1.9.0`, and `2.0.0-beta.1` is lower than `2.0.0`.

A suggestion for themes: raise PATCH for small colour tweaks, MINOR for
noticeable changes, MAJOR when the theme looks different altogether.

### `author`

Optional, up to 40 characters. Shown next to the version, and named in the
warning before the first install ("This plugin was made by …"). Without it the
warning says "someone else".

### `description`

Optional, up to 200 characters. One or two sentences about the look. It shows
in the list, on the detail view and on the website, and Glyph's search reads
it, so words like "warm", "pastel" or "high contrast" help people find your
theme.

### `license`

Optional, up to 40 characters, for example `MIT`, `CC0-1.0` or `CC-BY-4.0`.
Shown in the details. Add a matching `LICENSE` file to the repository.

### `min_app`

Optional. The oldest Glyph version your plugin works with, as a semantic
version (`0.7.0`). Older Glyph versions show the plugin as **Needs a newer
Glyph**. Themes rarely need this; extensions that use a function added in a
later Glyph should set it. Everything new in schema 3 (the kinds `plugin` and
`bundle`, `icon`, `look.spacing`, `page.topbar`, the `songs` permission)
needs `"min_app": "0.16.0"`.

Use a version that was released. A `min_app` between two releases (say `0.16.1`
when the next release is `0.16.2`) makes every real Glyph refuse the plugin.

### `max_app`

Optional (Glyph 0.13.6 or newer). The newest Glyph version your plugin works
with. Write a version (`0.14.2`) or a whole minor line (`0.14` or `0.14.x`,
any patch of it). It must not be older than `min_app`.

A newer Glyph doesn't offer the plugin (**Made for an older Glyph**). If it
is installed already, it stays installed but is **paused** (Settings ›
Plugins › Paused): it doesn't run until an update of the plugin fits. Only
set `max_app` when you know a later Glyph breaks your plugin.

### `changes`

Optional (Glyph 0.13.6 or newer), up to 300 characters. What changed in this
version. Glyph shows it with the update and in the plugin's list of versions.

### `kind`

Required. What the plugin is:

- `"theme"`: colours (`theme`) and optionally a [`look`](#look), nothing else.
- `"extension"`: anything below (needs `"schema": 2`). An extension may bring a
  `theme` and a `look` too.
- `"plugin"`: everything in one manifest: theme colours, a look, code
  (`main`), settings, menus, commands, a page and an icon. It works like
  `"extension"`, but needs `"schema": 3`.
- `"bundle"`: a list of other plugins that are installed together (needs
  `"schema": 3`). See [`bundle`](#bundle).

`"theme"` and `"extension"` keep working as before.

Glyph shows unknown kinds as **Needs a newer Glyph**, so new kinds can appear
without breaking older apps.

### `icon`

Optional, for every kind (needs `"min_app": "0.16.0"`). The plugin's own
picture: the path of a file in the repository, next to the manifest.

- `.png` (square, 32 to 1024 pixels), `.webp` or `.svg` (no `<script>`)
- at most 256 KB

Glyph shows it in the store, in the plugin list, on the plugin's sidebar entry
and on its title bar button (see [`page`](#page)).

### `bundle`

Required when `kind` is `"bundle"`, and only then. A list of 1 to 20 plugins,
each `{ "id", "repo" }`. `id` is another plugin's id; `repo` (`owner/name`) is
optional and picks the listing when two have the same id.

```json
"bundle": [{ "id": "sakura" }, { "id": "glyph-rules", "repo": "glyphmusic/plugins" }]
```

A bundle has nothing else: no `main`, `theme`, `look`, `settings` or
`permissions`. Those live in the plugins it lists.

- Installing the bundle installs each listed plugin from the catalog. Each one
  has its own checks. Code from a repository that nobody checked is still
  refused.
- A bundle inside a bundle is skipped.
- The install warning lists the code and the permissions of **all** plugins
  the bundle brings.
- Removing the bundle also removes the plugins it installed itself. Plugins you
  had before stay.

### `theme`

Required when `kind` is `"theme"`, optional for extensions. All colours are
`#rrggbb` (six hex digits, `#` optional, upper or lower case).

| Field | Required | Meaning |
| --- | --- | --- |
| `accent` | yes | the one highlight colour: logo, playing song, liked heart, active seek and volume bars, start-up animation, the Liked Songs tile |
| `glow` | no | three colours **dark → middle → bright** for the background glow while nothing plays. Without it, each view uses its own colours. |
| `base` | no | window background, default `#030303`. **Each channel at most `#24`**, so `#242424` is the brightest allowed grey. |

Why `base` has a limit: Glyph draws its panels as translucent black and its
text in light ink. A bright base would make text unreadable, so Glyph refuses
it instead of shipping a broken theme. What each colour does on screen, with
advice, is in [Designing a theme](themes.md).

### `look`

Optional, for themes and extensions, no code needed. Changes more than
colours. All fields are optional, but give at least one.

| Field | Meaning |
| --- | --- |
| `font` | the font for all text: `"inter"` (Glyph's), `"system"`, `"rounded"`, `"serif"` or `"mono"` (system fonts), or the path of your own font file (`.woff2`, `.woff`, `.ttf`, `.otf`, at most 2 MB). Own font files need Glyph 0.13.6 or newer. |
| `mono` | the monospaced font (numbers, ASCII art), like `font`. Glyph 0.13.6 or newer. |
| `home`, `sidebar`, `tabs` | parts of the home page, the sidebar and the phone tabs to put first (`order`) or hide (`hide`). See [Looks](looks.md#home-page-sidebar-and-tabs). Glyph 0.13.6 or newer. |
| `sidebar_position` | `"left"` (Glyph's) or `"right"`: where the sidebar sits on computers. Glyph 0.13.6 or newer. |
| `shell` | Arrange navigation and playback controls and add custom music sections to Home. See [Navigation, player and Home blocks](looks.md#navigation-player-and-home-blocks). |
| `splash` | own startup animation: ASCII `art`, optional `tint` and `speed`. See [Looks](looks.md#startup-animation). Glyph 0.13.6 or newer. |
| `app_icon` | path of your own app icon: a square `.png`, 64 to 1024 pixels, at most 1 MB. Glyph 0.13.6 or newer. |
| `radius` | corner roundness from `0` (square) over `1` (Glyph's) to `2` (very round). |
| `radii` | corner roundness of single parts, like `radius`: `covers`, `buttons`, `fields`, `cards`, `menus`, `dialogs`, `player`. Parts not named follow `radius`. Glyph 0.14.0 or newer. |
| `spacing` | space between and inside things: `0.5` (tight) over `1` (Glyph's) to `2` (airy). It scales all padding, margins and gaps. Glyph 0.16.0 or newer. |
| `spacings` | space of single parts, like `spacing` (each 0.5 to 2): `page`, `rows`, `grids`, `cards`, `sidebar`, `player`, `menus`, `dialogs`, `buttons`, `fields`, `settings`. Parts not named follow `spacing`. A part Glyph does not know needs a newer Glyph. Glyph 0.16.0 or newer. |
| `backgrounds` | up to 8 backgrounds (`.png`, `.jpg`, `.webp`, `.gif`, `.mp4`, `.webm`, at most 8 MB each; listed plugins only `.png`, `.jpg` and `.webp` for now), paths in the repository. They show up in **Settings › Appearance › Background**. |
| `css` | path of a style sheet (`.css`, at most 128 KB) for the whole interface. |
| `assets` | up to 40 files the style sheet may use with `url()`: fonts (`.woff2`, `.woff`, `.ttf`, `.otf`) and pictures (`.png`, `.jpg`, `.webp`, `.gif`, `.svg`), at most 2 MB each. |
| `icons` | Glyph icons to replace, up to 400: `{"heart": "icons/heart.svg"}`. Each `.svg` at most 32 KB. |
| `icons_hover` | a second `.svg` per icon, shown on hover, same rules as `icons`. Glyph 0.17.8 or newer. |
| `icon_hover` | a hover movement per icon: `none`, `hop`, `wiggle`, `grow`, `spin`, `turn`, `swing`, `sparkle`, `shake`, `lid`, `glow`, `ring`, `scan` or `gears`. See [Looks](looks.md#icons-on-hover). Glyph 0.17.8 or newer. |

All files of one look together may have 32 MB.

```json
"look": {
  "font": "fonts/Outfit.woff2",
  "mono": "mono",
  "app_icon": "icon.png",
  "radius": 1.6,
  "backgrounds": ["backgrounds/dunes.webp", "backgrounds/night.jpg"],
  "css": "look.css",
  "assets": ["textures/grain.png"],
  "icons": { "heart": "icons/heart.svg", "heart-fill": "icons/heart-fill.svg" }
}
```

Glyph downloads the files from the same commit as the manifest. How to write
the style sheet, and what it may not do: [Looks](looks.md).

## Extension fields

All optional, but an extension (or a `"plugin"`) needs at least one of `main`,
`strings`, `hide`, `theme` or `look`. `settings`, `menus`, `commands`, `page` and
`permissions` need `main`.

### `main`

Path of the plugin's code in the repository, relative to the manifest. Either:

- a **script**: `main.js`, plain JavaScript, UTF-8 text, at most 2 MiB. No
  build step. Needs `"min_app": "0.15.4"`. See [Scripts](scripts.md).
- a **WebAssembly module**: `plugin.wasm`, `dist/plugin.wasm`. It must start
  with `\0asm` and be at most 16 MiB. Commit the built file.

Glyph downloads it from the same commit as the manifest and stores it as
`code.js` or `code.wasm`. With
`main`, the plugin installs only from **Listed**. See [Extensions](extensions.md).

### `permissions`

What the code may use, from `playback`, `library`, `search`, `settings`,
`network`, `audio`, `lyrics_provider`, `songs` (needs `"min_app": "0.16.0"`),
`downloads` (save songs for offline listening, needs `"min_app": "0.16.2"`).
Each one is listed in the install warning. A permission Glyph does
not know yet makes the plugin **Needs a newer Glyph**. The functions behind
each permission are in the [API reference](api.md#permissions).

### `network`

Hosts the code may contact with `net.fetch`, up to 20: lowercase names like
`api.example.com`, or `*.example.com` for a domain and all its subdomains. No
schemes, ports or paths. Goes together with the `network` permission: one
without the other is invalid.

### `strings`

Texts by two-letter language code: `{"en": {"key": "text"}, "de": {…}}`, up
to 2000 per language and 500 characters each. Keys starting with your id
(`<id>.`) are your own; any other key replaces Glyph's text. `plugins.*`,
`account.*` and `mcp.*` can't be replaced. See [Settings, menus and
texts](settings-ui.md#glyphs-texts).

### `hide`

Up to 200 label keys of Glyph settings rows to hide (`sp.radio`). Not
`plugins.*`, `account.*` or `mcp.*`.

### `settings`

Up to 20 sections, each `{ "id", "page", "after", "title", "items" }` with
1-40 rows. Pages, row types and their fields: [Settings, menus and
texts](settings-ui.md#settings).

### `menus`

Up to 10 menu entries, each `{ "id", "label", "menu" }`. `menu` is `song`
(the default), `playlist` (your own playlists), `artist` or `album`. The last
three need `"min_app": "0.15.4"`. Picking one sends a `menu` event.

### `commands`

Up to 20 commands, each `{ "id", "label", "shortcut" }`. They show in the
quick search (Ctrl+K) with your plugin's name. `shortcut` is optional, like
`ctrl+shift+l`: `ctrl` (Cmd on macOS), `alt` and `shift`, then `a`-`z`,
`0`-`9` or `f1`-`f12`. Shift alone is not allowed, and Glyph's own shortcuts
win. Running one sends a `command` event. Needs `"min_app": "0.15.4"`.

```json
"commands": [
  { "id": "sleep_30", "label": { "en": "Sleep timer: 30 minutes", "de": "Schlaf-Timer: 30 Minuten" }, "shortcut": "ctrl+alt+s" }
]
```

### `page`

Your own page in the sidebar: `{ "title": "Rules" }` (1-30 characters).
Your code fills it with `ui.page` and gets a `page` event when it opens or a
button on it is pressed. Needs `"min_app": "0.15.4"`.

| Field | Meaning |
| --- | --- |
| `title` | the name in the sidebar, 1 to 30 characters |
| `topbar` | `true` puts a button in the title bar, beside the status marks. It opens the page. Your code can show a short status next to it with `ui.status`. Default `false`. |
| `icon` | a Glyph icon name (like `"radio"`) for that button and the sidebar entry. Empty: the plugin's own [`icon`](#icon), else a puzzle piece. |

`topbar` and `icon` need `"min_app": "0.16.0"`.

```json
"page": { "title": "Saved", "topbar": true, "icon": "download" }
```

### `slots`

Places where your code shows its own HTML, each in a locked box: up to 8, each
`{ "id", "place", "title" }`, one per place. `place` is `home.top`,
`home.bottom`, `shell.top`, `shell.bottom`, `queue`, `list`, `artist`,
`sidebar`, `player`, `now_playing`, `search`, `library`, `page`
(needs a `page`) or `settings`. `title` (optional, 40 characters) says what the
slot is. Your code fills a slot with `glyph.slot(id, html)` and gets a `slot`
event when something in it is pressed. Needs code and `"min_app": "0.16.2"`.
All about them: [Slots](slots.md).

```json
"slots": [{ "id": "save", "place": "player", "title": "Save for offline" }]
```

## Rules

The complete list, with the message `validate.mjs` and the index CI print:

| Rule | Message |
| --- | --- |
| the file is one JSON object | `the file must contain one JSON object` |
| `schema` is 1, 2 or 3 (or missing) | `schema must be 1, 2 or 3` |
| `id` format | `id must be 2-40 characters of a-z, 0-9 and single dashes (not at the start or end)` |
| `id` is not the template's | `give the plugin its own id ("change-me" is the template's)` |
| `name` 1 to 40 characters | `name must be 1-40 characters` |
| `author`, `license`, `description` are text | `author must be text` (and so on) |
| `author`, `license` ≤ 40 characters | `author may have at most 40 characters` |
| `description` ≤ 200 characters | `description may have at most 200 characters` |
| `version` is semantic | `version must be a semantic version like 1.0.0` |
| `min_app` is semantic | `min_app must be a semantic version like 0.7.0` |
| `max_app` format | `max_app must be a version like 0.14.2, 0.14 or 0.14.x` |
| `max_app` not below `min_app` | `min_app must not be newer than max_app` |
| `changes` ≤ 300 characters | `changes may have at most 300 characters` |
| `kind` is known | `kind must be one of: theme, extension, plugin, bundle (got …)` |
| theme object present | `a theme plugin needs a "theme" object` |
| a theme has nothing else | `a theme has colours only; use "kind": "extension" for more` |
| extensions use schema 2 or 3 | `extensions need "schema": 2` |
| plugins and bundles use schema 3 | `"kind": "plugin" needs "schema": 3` / `bundles need "schema": 3` |
| a bundle only lists plugins | `a bundle only lists plugins ("bundle"); put colours, a look or code in one of them` |
| bundle list | `a bundle lists 1 to 20 plugins` / `bundle: each plugin only once` / `bundle: repo must be like owner/name` |
| only bundles have `bundle` | `only a "kind": "bundle" lists other plugins in "bundle"` |
| `icon` is a picture file | `icon must be the path of a .png, .webp or .svg file in the repo` |
| `look.spacing` and `look.spacings` | `look.spacing must be a number from 0.5 to 2` / `look.spacings: "…" is not a part (…)` |
| `page.topbar` and `page.icon` | `page.topbar must be true or false` / `page.icon must be an icon name like "radio"` |
| an extension does something | `an extension needs code ("main"), "strings", "hide", a "theme" or a "look"` |
| `main` is a .js or .wasm path | `main must be the path of a .wasm or .js file in the repo` |
| settings, menus, commands, a page, slots, permissions come with code | `settings, menus, commands, a page, slots and permissions need code ("main")` |
| slots | `slots: a list of at most 8` / `slots: id "…" must be 1-40 of a-z, 0-9, _ and -` / `slots.…: place must be one of home.top, …` / `slots: one slot per place (…)` / `slots.…: is on the plugin's page, which needs a "page"` |
| new parts need a new Glyph | `commands needs Glyph 0.15.4: set "min_app" to "0.15.4" or higher` |
| permissions are known | `permissions are a list of: playback, library, search, settings, network, audio, lyrics_provider, songs, downloads` |
| hosts are host names | `network takes up to 20 host names like api.example.com or *.example.com` |
| `network` permission ⇔ hosts | `the network permission and the "network" hosts go together` |
| text keys | `strings: "…" is not a valid text key` |
| protected texts | `strings: "plugins.…" can't be replaced (…)` |
| protected rows | `hide: "…" can't be hidden` |
| section ids | `settings: section id "…" must be unique, 1-40 of a-z, 0-9, _ and -` |
| section pages | `settings.…: page must be one of own, playback, …` |
| rows per section | `settings.…: needs 1-40 items` |
| row ids unique | `settings: item id "…" is used twice (ids are unique across all sections)` |
| row types | `settings.….…: type must be one of toggle, slider, select, text, button, note, link, progress` |
| slider bounds | `settings.….…: needs min < max and a positive step` |
| select options | `settings.….…: needs 1-50 options, each with a value and a label` |
| defaults fit | `settings.….…: default must be …` |
| link urls | `settings.….…: needs an https url` |
| menu entries | `menus: id "…" must be unique, …` / `menus.…: needs a label of 1-40 characters` / `menus.…: menu must be one of song, playlist, artist, album` |
| commands | `commands: id "…" must be unique, …` / `commands.…: needs a label of 1-60 characters` / `commands.…: shortcut must be like ctrl+shift+l …` / `commands: the shortcut … is used twice` |
| page | `page: needs a title of 1-30 characters` |
| the code exists (index CI, `validate.mjs` on local files) | `main: … does not exist (build the plugin first)` / `the code is not a WebAssembly module` / `the script is not UTF-8 text` |
| `accent` is a colour | `theme.accent must be a colour like #ff8a3d` |
| `glow` is three colours | `theme.glow must be three colours like [...] (dark, middle, bright)` |
| `base` is a colour | `theme.base must be a colour like #050302` |
| `base` near black | `theme.base must stay near black: each channel at most #24 (got …)` |

In Glyph, a manifest that fails shows as **Invalid** (or is left out of the
community list). A future `schema`, unknown `kind`, permission, settings page
or row type, or a too-high `min_app` shows as **Needs a newer Glyph** instead,
and a `max_app` below the running Glyph as **Made for an older Glyph**.

## Several plugins in one repository

Only a manifest at the **root** shows up under Community. To publish several
themes from one repository, put each in its own folder and list them in the
index:

```
my-themes/
├── coral/glyph-plugin.json
├── mint/glyph-plugin.json
└── dusk/glyph-plugin.json
```

```json
{ "repo": "you/my-themes", "path": "coral", "rev": "<commit>" }
```

Plugins in folders show no stars, because the repository's stars belong to all
of them. Most makers are better off with one repository per theme.

## JSON Schema

[`schema/glyph-plugin.schema.json`](https://github.com/glyphmusic/plugins/blob/main/schema/glyph-plugin.schema.json)
describes the same format for editors. It catches most mistakes while you
type, but not all (for example the near-black rule for `base`, protected text
keys or unique row ids), so run `validate.mjs` before publishing (see [Test
your plugin](testing.md)).
