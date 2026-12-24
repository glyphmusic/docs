---
description: Restyle all of Glyph with a theme or extension: fonts, corners, icons, the app icon, the order of the home page and sidebar, background pictures and a style sheet for every window, menu and dialog.
---

# Looks

A theme changes colours. A **look** can change the whole interface: the
font (also your own), how round corners are, Glyph's icons, the app icon,
pictures for the background, and a style sheet that reaches every part of Glyph: the main
window, settings, menus, dialogs, toasts, tooltips and the mini player. A look
is pure data, so it works in themes and in extensions without code, and
installs from **Community** too.

```json
{
  "schema": 2,
  "id": "paper",
  "name": "Paper",
  "version": "1.0.0",
  "kind": "theme",
  "theme": { "accent": "#f2c14e", "base": "#0a0806" },
  "look": {
    "font": "fonts/Literata.woff2",
    "app_icon": "icon.png",
    "radius": 0.4,
    "backgrounds": ["backgrounds/paper.webp"],
    "css": "look.css",
    "assets": ["textures/grain.png"],
    "icons": { "heart": "icons/heart.svg", "heart-fill": "icons/heart-fill.svg" }
  }
}
```

Every field is described in the [manifest reference](manifest.md#look).

## Which Glyph a look needs

Set [`min_app`](manifest.md#min-app) to the newest version your look needs:
`0.12.11` for a look at all, `0.13.6` if it uses `app_icon`, an own font file,
`mono`, `home`, `sidebar`, `tabs`, `sidebar_position` or `splash`, `0.16.0`
if it uses `spacing` or `spacings`, and `0.18.1` if it uses `shell`. An older
Glyph ignores parts it doesn't know and would install the plugin without
them, so the index check refuses a lower `min_app`.

## When a look shows

- A **theme's** look shows while people use that theme, together with its
  colours.
- An **extension's** look shows while the extension is turned on.
- Pictures always show up in **Settings › Appearance › Background**
  (with the plugin's name under them) while the plugin is installed and on.
  People pick them there; a look never switches the background by itself.
- **Settings › Plugins** always looks like Glyph. While it (or a plugin's
  install warning) is open, every look pauses: the plugin warnings stay
  readable, and people can always turn a look off. `Ctrl+Alt+P` (`⌘⌥P` on a
  Mac) opens it from anywhere, so even a look that hides everything can be
  undone. The plugin's page there shows a **preview** instead: its app icon,
  the icons it replaces, its background pictures and its startup animation
  (loaded from GitHub at the listed commit).
- The plugin's page also lists what the look **replaces of people's own
  settings** (background and colours for a style sheet, font, corners, app
  icon, layout, startup animation, icons, texts), and shows **Plugin
  conflict** when another plugin in use changes the same thing.

### Two plugins, one thing

Only one plugin can set the font, the corners, the app icon, an icon, a text,
the layout, the sidebar position or the startup animation. Glyph shows
"Plugin conflict" on both plugins' pages and says which one wins. People
pick the winner there with **Use this one**, and Glyph remembers it. Until
they pick, the plugin whose **name comes first** wins.
Style sheets all apply, one after another.

## Fonts

`font` picks the font for all text in Glyph. It is one of Glyph's font
stacks, `inter` (the default), `system`, `rounded`, `serif` or `mono`, which
come from the system, or the path of your own font file:

```json
"look": { "font": "fonts/Literata.woff2", "mono": "fonts/Code.woff2" }
```

`mono` is the same for the monospaced font (numbers, ASCII art). A font file
is a `.woff2`, `.woff`, `.ttf` or `.otf`, at most 2 MB; `.woff2` is the
smallest. Glyph uses it everywhere, also in menus, dialogs and the mini
player. A variable font gives every weight from one file; a font with only one
weight shows all text in that weight. Own font files and `mono` need Glyph 0.13.6 or newer;
older versions wait with the plugin until they are updated.

For more control (several weights, italics), put the files into `assets` and
load them in the style sheet:

```css
@font-face {
  font-family: "Literata";
  src: url("fonts/Literata.woff2") format("woff2");
  font-weight: 200 900;
}
:root { --font: "Literata", Georgia, serif; }
```

Glyph uses `--font` everywhere. `--mono` is the monospaced font (ASCII art,
numbers).

## App icon

`app_icon` replaces Glyph's app icon with your own:

```json
"look": { "app_icon": "icon.png" }
```

The file is a square `.png`, 64 to 1024 pixels (512 × 512 is a good size), at
most 1 MB. Glyph shows it on the window, the taskbar, the tray and the Dock on
a Mac, and on Android in the app overview. Glyph scales big icons down to
256 pixels for the window and tray. The icon on the Android home screen, the
desktop, the Windows Start menu and a pinned taskbar stays Glyph's, because
the system only lets apps pick from icons they ship with. On Android, the
plugin's page has **Add to home screen**: it puts a Glyph shortcut with your
icon on the home screen (Android asks first).

If the icon has the wrong size or is missing, the plugin's page says so under
"These parts of the look don't work", and Glyph keeps its own icon.

The icon shows while the look is in use: a theme's while that theme is picked,
an extension's while it is on. Turn the plugin off and Glyph's icon comes back.
If two plugins bring an app icon, the one that wins the conflict is used. `app_icon` needs
Glyph 0.13.6 or newer.

## Home page, sidebar and tabs

`home`, `sidebar` and `tabs` put parts of Glyph in a new order or hide them:

```json
"look": {
  "home": { "order": ["mixes", "recent"], "hide": ["trending", "greeting"] },
  "sidebar": { "order": ["lists"], "hide": ["now_playing"] },
  "tabs": { "order": ["library", "home", "search"] }
}
```

`order` lists the parts that come first; the others follow in Glyph's order.
`hide` lists the parts that go away. Both are optional.

| Area | Parts |
| --- | --- |
| `home` (the home page) | `greeting`, `cards`, `recent`, `new_releases`, `mixes`, `recs`, `community_played`, `community_liked`, `trending`, `block_<id>` for each of your own sections |
| `sidebar` (computer) | `home`, `search`, `library`, `now_playing`, `lists` (your recent lists and artists) |
| `tabs` (the tabs at the bottom on phones) | `home`, `search`, `library` |

Settings always stays in the sidebar, and a look never hides every tab, so
people can always reach **Settings › Plugins**. A name Glyph does not know is
skipped, so a layout made for a newer Glyph still works. If two plugins change
the same area, the first one by name wins. These fields need Glyph 0.13.6 or
newer.

## Navigation, player and Home blocks

The `look.shell` field works in themes and extensions in Glyph 0.18.1 or later. Glyph renders
the controls and music. You need no code or permissions to use it. A look
never receives the songs, listening history or playback credentials.

```json
"look": {
  "shell": {
    "navigation": "rail",
    "player": "inset",
    "mobile": "player-first",
    "mix_art": "track",
    "transport": { "order": ["previous", "play", "next"] },
    "tools": { "order": ["queue", "volume"], "hide": ["mini"] },
    "blocks": [
      { "id": "wave", "style": "hero", "source": "auto",
        "title": { "en": "My\nWave", "de": "Meine\nWelle" } },
      { "id": "favourites", "style": "rows", "source": "liked", "limit": 6 }
    ]
  },
  "home": { "order": ["block_wave", "mixes", "block_favourites"], "hide": ["greeting"] }
}
```

| Shell field | Choices |
| --- | --- |
| `navigation` | `rail` for icons, `wide` for labels, `top` for a horizontal bar. Omit to keep the resizable sidebar. |
| `player` | `bottom` spans the window, `inset` leaves room for the sidebar, `top` sits under the title bar. Omit for automatic placement. Full-screen playback keeps its own controls. |
| `mobile` | `player-first` or `tabs-first` in the bottom dock. Landscape phones with a side rail keep that rail. |
| `mix_art` | `glyph` for the usual artwork or `track` for a song cover on mix cards. |
| `transport` | Order or hide `shuffle`, `previous`, `play`, `next`, `repeat`. The manifest must keep `play`. |
| `tools` | Order or hide `more`, `effects`, `devices`, `volume`, `mini`, `queue`. |

Use up to eight `blocks`. Each needs a unique `id` of 1 to 32 lowercase
letters, digits, underscores or hyphens. Choose `hero` for a large play
button and a button to open the selection, `cards` for a horizontal shelf,
or `rows` for a grid of songs. The optional `title` accepts plain text or
translations of up to 80 characters each. The `limit` sets the selection size
from 1 to 24 songs, with 12 by default.

Use `mix` for the first available mix, `recs`, `liked`, `recent`, `trending`,
`community_played` or `community_liked`. The `auto` source tries the first
five in that order. Glyph skips empty blocks. A block comes before the
built-in sections unless you place it with `home.order`. Use `home.hide` to
remove a built-in section when your block already shows its songs.

The first active plugin with a shell supplies the entire shell. Users can
keep their own layout in the plugin's settings and still use its colours
and style sheet. Scope layout-specific CSS to `[data-navigation]`,
`[data-player]`, `[data-mobile]` or `[data-block]` to respect that choice.

## Sidebar on the right

`sidebar_position` puts the sidebar on the right side of the window on
computers:

```json
"look": { "sidebar_position": "right" }
```

The side panel with the queue, lyrics and devices then opens on the left.
Dragging the edges to resize and the tooltips follow. `"left"` is Glyph's
normal layout. Phones are not changed. Glyph 0.13.6 or newer.

Users can also pick the sidebar side and the player's place (bottom or top)
in Settings > Appearance. Their choice wins over `sidebar_position` and
`shell.player` (an `inset` player stays inset when they pick bottom).

## Startup animation

`splash` replaces the Glyph note that the characters fly together into when
Glyph starts:

```json
"look": {
  "splash": {
    "art": [
      "  .--.  ",
      " ( ** ) ",
      "  `--'  "
    ],
    "tint": [
      "        ",
      "   pp   ",
      "        "
    ],
    "speed": 1
  }
}
```

- `art`: up to 40 rows of up to 60 characters. Use printable ASCII
  characters (letters, digits, `.-*#@/\|` and so on); spaces stay empty.
- `tint` (optional): the same rows again. A `p` draws the character at that
  place in the accent colour, anything else in white.
- `speed` (optional): from `0.5` (slow) to `2` (fast); `1` is Glyph's.

Glyph learns about a look only after it has started, so the new animation
shows from the next start on. People who turned the startup animation off in
**Settings › Appearance** see none. Glyph 0.13.6 or newer.

## Corners

`radius` scales every corner of the interface: `0.5` makes them half as
round, `2` twice as round, `0` square. Round shapes (circles, pills) stay
round. Glyph's base radius (`--radius`, 10 px) follows too: `0.5` gives 5 px,
`2` gives 20 px. Your style sheet can read it as `var(--radius)` and the
factor as `var(--radius-k)`, or set any corner itself; the corners in your
style sheet are not scaled. Before Glyph 0.13.7, `radius` only changed a few
panels; before 0.13.8, covers, loading boxes and some menus kept their corners.

`radii` sets single parts on their own, with the same `0` to `2` scale:

```json
"radii": { "covers": 0, "buttons": 2, "dialogs": 1.4 }
```

Parts: `covers` (covers, artist pictures), `buttons` (buttons, chips,
toggles, tabs), `fields` (search and input fields), `cards` (cards, panels,
rows and everything else), `menus` (menus, tooltips), `dialogs` (sheets,
dialogs, toasts) and `player` (player bar, mini player, Now Playing). Parts
not named follow `radius`. Glyph 0.14.0 or newer; older versions ignore
`radii` and use `radius` only.

## Space

`spacing` scales all the space in the interface: padding, margins and gaps.
`1` is Glyph's, `0.5` is tight (half the space), `2` is airy (twice the
space). Sizes of text, covers and icons stay as they are. It works like
`radius`.

`spacings` sets single parts on their own, with the same `0.5` to `2` scale,
like `radii`:

```json
"spacing": 0.9,
"spacings": { "rows": 0.6, "sidebar": 1.3 }
```

Parts: `page`, `rows` (song and list rows), `grids` (shelves and tiles),
`cards`, `sidebar`, `player` (player bar, mini player, Now Playing), `menus`
(menus, tooltips), `dialogs` (sheets, dialogs, toasts), `buttons`, `fields`
and `settings`. Parts not named follow `spacing`. A part name Glyph does not
know makes the plugin need a newer Glyph.

Your own style sheet is not scaled. It can read the factor as
`var(--space-k)` (on `:root`): `padding: calc(12px * var(--space-k))`.
Glyph 0.16.0 or newer.

## Icons

`icons` replaces Glyph's icons by name: `"heart": "icons/heart.svg"`. Glyph
draws an icon as a mask in the current text colour, so only the shape counts:
draw it black or with `currentColor` on a 24 × 24 box, like Glyph's own set.
Toggles show `<name>-fill` when they are on (`heart-fill`, `pin-fill`,
`list-music-fill`, `thumbs-up-fill`, `layout-split-fill`,
`picture-in-picture-2-fill`); replace both so they match. The names are the
file names in Glyph's icon folder
([assets/icons/ui](https://github.com/glyphmusic/apps/tree/main/assets/icons/ui)),
without `.svg`. Icons you don't list stay Glyph's.

### Icons on hover

Two optional fields change what happens while the pointer is on a button
(Glyph 0.17.8 or newer):

- `icons_hover` swaps in a second picture, for example an open lid:
  `"icons_hover": { "gift": "icons/gift-open.svg" }`. Same rules as `icons`.
- `icon_hover` picks a movement per icon: `"icon_hover": { "heart": "hop" }`.
  Choose `hop`, `wiggle`, `grow`, `spin`, `turn`, `swing`, `sparkle`,
  `shake`, `lid`, `glow`, `ring`, `scan` or `gears`. `none` turns off Glyph's
  own movement for that icon.

## Background pictures

Up to 8 backgrounds, at most 8 MB each: pictures (`.png`, `.jpg`, `.webp`,
`.gif`) or short videos (`.mp4`, `.webm`). For a [listed
plugin](README.md#two-places-a-plugin-can-come-from), the index check takes only
`.png`, `.jpg` and `.webp` for now. Big screens
show them up to 3840 pixels wide; a 2560 × 1440 WebP of 300-800 KB is a good
size. People can darken and blur the picture, but calm pictures without bright
spots in the middle work best.

## The style sheet

`css` points to a style sheet in your repository. Glyph adds it after its own
styles, for the whole interface. Anything CSS can do is allowed: change
colours, sizes, spacing and fonts, move things with grid and flex, hide parts
with `display: none`, add borders, shadows or textures.

Glyph pauses infinite CSS animations while the window is inactive. They
resume from the same point when it regains focus. Slow, linear decorations
that repaint a pseudo-element on every frame use roughly 24 steps per
second, or 12 on phones and in Performance mode. Prefer animating transforms
and opacity for smoother motion.

### Hooks you can rely on

Glyph's own class names can change in any version. These stay:

| Selector | What it is |
| --- | --- |
| `:root` | the whole app (set variables here) |
| `[data-skin]` | the main window (computer) or the phone screens |
| `[data-view="home"]` | current page on the skin root. Other values include `search`, `library`, `list`, `artist`, `now_playing` and `plugin`. |
| `[data-block="wave"]` | your block by id. Use `[data-style="rows"]` to match a style. |
| `[data-section="mixes"]` | a built-in Home section. Use `personalized` for the suggestions grouped with `recs`. |
| `[data-control="queue"]` | a player control by its transport or tool name. Scope with `[data-part="player-bar"]`, `[data-part="now-playing"]` or `[data-part="hero"]`. |
| `[data-filter="artists"]` | the search results view with the artist filter selected. Other values are `all`, `tracks`, `albums`, `playlists` and `plugins`. |
| `[data-kind="playlist"]` | a list or library card by kind. Examples include `album`, `liked`, `recent` and `downloads`. |
| `[data-active="true"]` | the current timed lyric line in the player or phone lyrics view |
| `[data-expanded]` | the full lyrics screen on a phone |
| `html[data-playing="true"]` | while a song plays (`"false"` when paused or stopped) |
| `html[data-song-action="play"]` | for a moment after the listener does something: `play`, `pause`, `next`, `prev`, `like`, `unlike` or `seek`. Use it to start an animation |
| `[data-part="titlebar"]` | the bar at the top with search |
| `[data-part="sidebar"]` | the left sidebar |
| `[data-part="page"]` | the page in the middle |
| `[data-part="side-panel"]` | the right panel (queue, lyrics, devices) |
| `[data-part="player-bar"]` | the player bar at the bottom |
| `[data-part="settings"]` | the settings window |
| `[data-part="menu"]` | right-click menus (and the menus that slide up on phones) |
| `[data-part="dialog"]` | dialogs (confirm, new playlist, rename) |
| `[data-part="toasts"]` | the messages at the bottom |
| `[data-part="tooltip"]` | tooltips |
| `[data-part="mini-player"]` | the mini player (bar and card) |
| `[data-part="tab-bar"]` | the tabs at the bottom (phones) |
| `[data-part="mini-bar"]` | the small player above the tabs (phones) |
| `[data-part="now-playing"]` | the expanded player on computers and phones |
| `[data-part="list-glow"]` | the colour wash at the top of playlists, albums and mixes (`display: none` takes it away) |
| `[data-part="plugin-page"]` | a plugin's own page (the `ui.page` content) |
| `[data-part="plugin-topbar"]` | a plugin's title bar button, with its status |
| `[data-part="song-deco-cover"]` | what a plugin puts on a cover: the badge and its HTML |
| `[data-part="song-deco-title"]` | what a plugin puts next to a title: the tag, its own title text and HTML |
| `[data-part="song-deco-row"]` | what a plugin puts on a song row: its HTML |

These additional `data-part` values let you style individual pieces.

| Area | Parts |
| --- | --- |
| Window | `workspace`, `sidebar-dock`, `panel-dock`, `player-dock`, `page-frame`, `page-scroll`, `page-content` |
| Navigation | `title-start`, `logo`, `history`, `title-center`, `title-end`, `window-controls`, `navigation`, `shortcuts`, `navigation-tools`. Use `[data-item="library"]` and `[aria-current="page"]` on navigation buttons. |
| Home | `home`, `home-cards`, `home-section`, `home-block`, `hero`, `hero-title`, `hero-art`, `hero-actions`, `block-rows`, `heading`, `section-title`, `section-accent`, `shelf` |
| Cards | `mix-card` (with `data-index` and `--mix-hue`), `mix-art` and `mix-label` with track covers, `song-card`, `list-card`, `artist-card`, `release-card`, `card-art`, `card-title`, `card-subtitle` |
| Songs | `song-row`, `song-index`, `song-cover`, `song-meta`, `song-title`, `song-artist`, `song-album`, `song-duration`, `song-like`, `song-more` |
| Search | `search`, `search-field`, `search-popup`, `search-filters`, `filter`, `kind-label`, `search-history`, `search-recent`, `search-suggestions`, `search-suggestion`, `search-results`, `search-artist`, `search-album`, `search-mix`, `search-lyrics`, `search-albums`, `search-show-all` |
| Library | `library`, `library-header`, `library-actions`, `library-filters`, `library-grid`, `library-card`, `library-artists` |
| Playlists and albums | `list`, `list-header`, `list-summary`, `list-cover`, `list-info`, `list-kind`, `list-title`, `list-meta`, `list-actions`, `list-primary`, `list-secondary`, `play-button`, `local-search`, `local-search-field`, `list-sticky`, `list-columns`, `list-rows` |
| Artists | `artist`, `artist-header`, `artist-photo`, `artist-info`, `artist-name`, `artist-meta`, `artist-actions`, `artist-about`, `artist-body`, `artist-popular`, `artist-tracks`, `artist-liked`, `artist-releases`, `artist-similar` |
| Queue | `queue`, `panel-scroll`, `queue-title`, `queue-current`, `queue-group`, `queue-row`, `side-panel-content` |
| Playback | `player-tint`, `player-track`, `player-open`, `player-center`, `transport`, `timeline`, `player-actions`, `player-tools`, `player-title`, `player-artist`, `player-time`, `player-volume`, `slider-track`, `slider-fill`, `slider-thumb` |
| Expanded player | `player-backdrop`, `now-playing-toolbar`, `now-playing-body`, `now-playing-controls`, `now-playing-cover`, `now-playing-meta`, `lyrics`, `lyrics-scroll`, `lyrics-line`, `lyrics-plain` |
| Phones | `mobile-pane`, `mobile-header`, `mobile-dock`, `side-rail`, `mobile-drawer`, `drawer-profile`, `drawer-item`, `devices` |
| More pages and panels | `settings-screen` (phones), `home-settings`, `account-setup`, `playlist-check`, `playlist-scrollframe`, `artist-upcoming`, `mini-toggle`, `music-dock` |
| Plugin content | `plugin-slot` with `data-place`. Target individual frames by `data-plugin` and `data-slot`. |

The song decorations are made by plugins with the `songs` permission (see
[Mark songs](api.md#mark-songs-songs)). A plugin that is both a look and a
script can style its own marks with the CSS classes it sets (`class` in a
decoration) in its style sheet.

### Styling individual pages

When `look.shell.mix_art` is `track` and a cover is available, the
`mix-label` element exposes the mix number in `data-index` and the local
translation of “Mix” in `data-label`. Use these attributes to number
the covers while keeping the mix title on the card.

Start a rule with the page or component you want to change. The same song
title can appear in Search, a playlist and the queue at once.

```css
[data-part="search-filters"] [data-part="filter"][aria-pressed="true"] {
  background: var(--accent);
  color: #10140d;
}
[data-part="library-card"][data-kind="liked"] [data-part="card-title"] {
  color: var(--accent);
}
[data-part="list"][data-kind="playlist"] [data-part="list-header"] {
  background: linear-gradient(180deg, var(--list-color, #233124), transparent);
}
[data-part="artist"] [data-part="artist-name"] { letter-spacing: -.03em; }
[data-part="player-bar"] [data-part="slider-fill"] { background: var(--accent); }
[data-part="lyrics"] [data-part="lyrics-line"][data-active="true"] { color: white; }
```

On desktop, `list-header` supplies `--list-color` when Glyph has extracted
a colour from the cover. Give it a fallback for missing or still loading art.
Use `list-glow` to adjust the existing wash. Keep the height of individual
song rows unchanged. Glyph measures scroll positions and drag targets using
the row height. Apply spacing to the list around the rows.

The phone library uses rows and the desktop library uses a grid. Both
expose `library-card`. On phones the player opens over the current page,
so scope player rules to `[data-part="now-playing"]`. The phone lyrics
screen has its own `[data-part="lyrics"][data-expanded]` root. A compact
player, a track without timed lyrics or a page without a photo may omit
parts. Keep the playback controls and the text readable in each case.

### Scroll motion and active items

Set `--glyph-scroll-motion: 1` on any scrolling element. Children can
follow at different speeds using the distance travelled over the last
40, 80 or 120 milliseconds. The first sample sets the starting position.
Use a zero fallback for rest and reduced motion.

| Variable | What it is |
| --- | --- |
| `--glyph-scroll-motion` | Set to 1 on the scroll container to enable motion signals. |
| `--glyph-trail-x-40`, `--glyph-trail-x-80`, `--glyph-trail-x-120` | Signed horizontal distance in CSS pixels over each interval. |
| `--glyph-trail-y-40`, `--glyph-trail-y-80`, `--glyph-trail-y-120` | Signed vertical distance in CSS pixels over each interval. |

| Selector | What it selects |
| --- | --- |
| `[data-scrolling]` | An opted-in container during motion and the next 120 ms. |
| `[data-part="song-row"][data-current="true"]` | The current track, including while paused. |
| `[data-part="song-row"][data-selected="true"]` | A selected track. |
| `[data-part="lyrics-scroll"][data-has-active="true"]` | Lyrics with a current timed line. |
| `[data-part="lyrics-line"][data-offset]` | Signed line index relative to the active line. Zero is current, negative is past. Absent without an active line. |

For example, let queue titles drift while keeping the row in place for dragging.

```css
[data-part="queue"] [data-part="panel-scroll"] { --glyph-scroll-motion: 1; }
[data-part="queue-row"] [data-part="song-title"] {
  translate: 0 clamp(-5px, var(--glyph-trail-y-40, 0px), 5px);
}
```

The [Afterglow example](https://github.com/glyphmusic/plugins/tree/main/examples/afterglow)
uses all three delays for past lyrics and blurs inactive lines on desktop
and in both phone lyrics views. Use `translate` to preserve the built-in
active line scale.

### Variables

Set them on `:root`. The most useful ones:

| Variable | What it is |
| --- | --- |
| `--font`, `--mono` | fonts |
| `--ink` | text colour as `r, g, b` (light by default; Glyph flips it on bright backgrounds) |
| `--text`, `--dim`, `--faint`, `--ghost` | text at full, 72 %, 56 % and 22 % strength |
| `--panel`, `--panel-strong`, `--panel-light` | panel fills |
| `--card`, `--card-hover`, `--hover`, `--active` | cards and hover / pressed fills |
| `--border`, `--border-strong`, `--border-faint` | lines |
| `--danger`, `--ok`, `--warn` | red, green, yellow |
| `--radius` | corner radius |
| `--gap` | space between panels |
| `--space-k` | the factor of `spacing` (1 = Glyph's) |
| `--page-x`, `--page-top` | page margins |
| `--titlebar-h`, `--player-h` | heights of the titlebar and the player bar |
| `--xs`, `--sm`, `--md`, `--lg` | text sizes |

The accent and the window background come from the theme (`--accent`,
`--bg`); a look can override them too.

```css
:root {
  --panel: rgba(10, 8, 6, .82);
  --gap: 14px;
  --border: rgba(242, 193, 78, .25);
}
[data-part="sidebar"] {
  background: url("textures/grain.png"), var(--panel);
}
[data-part="player-bar"] {
  border-radius: calc(var(--radius) * 2);
}
[data-part="titlebar"] [data-part="logo"] {
  display: none;
}
```

Glyph's own styles are specific (`.row.svelte-1x2y3z`). If a rule does not
win, make your selector more specific or add `!important`.

### Rules

Glyph refuses to install a look whose style sheet:

- is larger than 128 KB or not UTF-8 text,
- uses `url()` for anything but a file listed in `assets` (no web
  addresses, no `data:`),
- uses `@import`, `image-set(`, `image(`, `src(`, `element(`, `@namespace`,
  `@charset` or old script hooks (`expression(`, `javascript:`,
  `-moz-binding`, `behavior:`),
- contains a backslash (`\`) or `<` (escapes could hide the words above),
- has a `}` without a `{`, a `{` without a `}`, an unclosed comment or an
  unclosed string.

Glyph puts the assets into the style sheet itself before it applies it, so a
look never loads anything from anywhere. `node validate.mjs` (see
[Test your plugin](testing.md)) runs the same checks on your files.

## Make your own look

You don't have to publish anything to restyle your own Glyph:

1. Open the plugins folder (**Settings › Plugins**, folder button).
2. Make a folder named like your look's id, for example `my-look`.
3. Put a `glyph-plugin.json` into it, with a `look` and your `look.css`
   (and any fonts, pictures and icons next to it).
4. Click **Reload** in **Settings › Plugins**.

Edit the style sheet and click **Reload** again to see the change. If
something goes wrong, `Ctrl+Alt+P` brings you back to **Settings › Plugins**
in its normal look.
