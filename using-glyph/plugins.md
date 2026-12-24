---
description: Install themes and extensions from GitHub, manage their permissions and updates, or make your own.
---

# Plugins

**Settings › Plugins** installs themes and extensions made by other people.
Themes appear next to the built-in ones in **Settings › Appearance › Colour
theme**. Extensions can change texts and settings, add controls, entries in the
song, playlist, artist and album menus, commands in the quick search (Ctrl+K) and
their own page, and run code (a script or WebAssembly) with the permissions shown
before installation.

The [web player](web-player.md) supports themes, looks, text changes and
hidden settings. If a plugin also includes a script or WebAssembly code, only
its visual and text changes apply in the browser. Plugins that contain only
code require the desktop or phone app.

## Where plugins come from

Glyph loads the list straight from GitHub on your device. Plugins also
work with your own server or in direct mode. If the Glyph service is
unavailable, the list still works without download counts.

| Section | Source | Can install |
| --- | --- | --- |
| **Listed** | the index in [glyphmusic/plugins](https://github.com/glyphmusic/plugins). Each version is checked against the plugin rules (valid file, pinned version) before it is added. | everything |
| **Community** | every GitHub repository with the topic [`glyph-plugin`](https://github.com/topics/glyph-plugin). Nobody checks these. | themes and extensions without code |

The list is cached for an hour. **Refresh** loads it again.

**Downloads** counts accounts that synced a confirmed installation of
that plugin from its GitHub repository. Updates, reinstalls and extra
devices count once. Local plugins and installs without sync are excluded.
The server keeps the plugin identifier and account ID for deduplication
until the account is deleted. Only totals are public. They can take five
minutes to refresh. Older installs count if they were still confirmed in
sync when counting started.

## Plugins are other people's work

Plugins are made by other people, not by Glyph. Glyph has nothing to do with
them and cannot say whether a plugin is good or bad. **You install plugins at
your own risk.**

- **Listed** only means a plugin's file follows the plugin rules. It is no
  review of quality or safety.
- **Community** plugins come straight from GitHub. Nobody from Glyph has
  looked at them.
- Before the first install of a plugin, Glyph shows this warning and asks you
  to confirm (**Install anyway**). You can tick **Don't show this again**.
  Code plugins always ask on first install. Updates come from the same
  repository; new code, permissions or network hosts require confirmation.

Themes contain only colours, no code, so they cannot do anything on your
device beyond changing how Glyph looks.

## On the website

[glyph.my/plugins](https://glyph.my/plugins) shows the same catalog, with the
same search, order and star counts. Click a
plugin to see its details and colours; the page background glows in the
theme's colours. **Install in Glyph** opens the app on that plugin, ready to
install. The link behind it is `glyph://plugin/<id>`, so you can share it too.

## Install, update, remove

- **Browse** lists the plugins with their GitHub stars. Type in the search
  field to find one: the search is forgiving, so `mdnt` finds "Midnight", and it
  looks at names, authors and descriptions. Order the list by **Most stars**,
  **Recently updated** or **Name**; Glyph remembers your choice.
- Click a name for details. **Install** adds a plugin, and a new theme is
  applied right away.
- **Installed** shows what you have. **Use** switches to a theme, and the bin
  removes the plugin. If you remove the theme in use, Glyph switches back to the
  default theme.
- **Update automatically** (on by default) installs a higher version as soon as
  the same repository publishes one. Glyph checks when it starts and when you
  open the page, at most once an hour. Turned off, **Update to …** appears next
  to the plugin instead.
- **Check for updates** loads the catalog fresh, and **Update all** installs
  every waiting update.
- A plugin's **Versions** page shows which versions fit your Glyph and lets you
  install an earlier one. **Keep this version** stops automatic updates for it;
  it turns on by itself when you go back to an earlier version.
- A plugin that needs a newer Glyph stays installed but paused until an update
  fits.
- Plugins made by Glyph are marked **By Glyph** and install without the warning.
  What they may do is still listed.
- Now and then Glyph installs an official plugin by itself for a limited time,
  such as a seasonal theme. A notice tells you, with **Keep** and **Remove**.
- Plugins are stored in the `plugins` folder of Glyph's data folder
  (**Settings › About › Support › Data folder**).
- **Sync across devices** (on a plugin's page, on by default when signed in)
  installs the plugin on all your signed-in devices and keeps it updated
  there. Your own `.zip` plugins sync too; they count toward your account
  storage. Turn it off to keep a plugin only on this device. A device that is
  offline gets the plugin when it comes back online.

## Looks

Themes and extensions can include a **look**. A look can move the navigation
and player, reorder playback controls, arrange Home and change how Search,
Library, playlists, albums, artist pages, the queue and lyrics appear. It can
also bring fonts, icons and background pictures or change how menus, dialogs
and the mini player look.

To try a theme from a zip file, open **Settings › Plugins ›
Install from .zip**. Select the file and review the installation prompt.
You can switch themes under **Installed** with **Use**. Close Settings to see
the result.

- A theme's look shows while you use that theme. An extension's look shows
  while the extension is turned on.
- Opening **Settings › Plugins** pauses all looks so you can switch themes
  or turn off an extension. Press `Ctrl+Alt+P` (`⌘⌥P` on a Mac) to get there
  even if a look hides the settings button.
- A look only uses its own files (fonts, pictures, icons from its
  repository). It can't load anything from the internet.
- The plugin's page lists what its look changes under **What it does**.

### Keep some of your own settings

A plugin can replace settings such as your font, corners, icons, layout, texts
or startup animation. Open the plugin under **Installed** and unfold **Replaces
your own settings**:

- **Reset** next to a part brings your own setting back while the plugin stays
  on. **Use the plugin's** undoes that.
- **Reset all** takes every part back at once.

If two plugins change the same thing, their pages show **Plugin conflict** and
say which one wins. Press **Use this one** to choose the other.

A **bundle** installs several plugins together. Its page lists them under **In
this bundle**.

### Make your own

Want to change Glyph yourself? A look is a folder with a
`glyph-plugin.json` and a style sheet; put it into the plugins folder and it
works without publishing anything. See [Looks](../plugins/looks.md).

## Extensions

Besides themes, plugins can be **extensions**. They can rename texts, hide
settings, add their own page under **Settings › Plugins** (it gets a tab next
to Installed and Browse) or a page in the sidebar above Glyph's own entries,
add sections to Glyph's settings pages, entries to the song, playlist, artist
and album menus, and commands with keyboard shortcuts. They can skip songs by
rule, sort and clean up playlists, and run code (a plain JavaScript file or
WebAssembly): show toasts, react to the song that plays, talk to services like
Last.fm, change settings.

- **Before installing**, Glyph lists everything the plugin may do: run code,
  control playback, read or change your library, search, change settings,
  contact a website. Read the list; you can't grant only part of it.
- **Plugins with code** install only from **Listed**.
- **Switch it off** with the switch next to it under **Installed**, or **Turn
  off** on its page. Its texts, rows, sections, menu entries and code are gone
  until you switch it on; its settings stay.
- **Updates** that want new permissions wait until you open the plugin and
  agree, even with automatic updates on.
- **Hide parts:** right-click (long press on a phone) a plugin's sidebar entry,
  title bar button or search result and pick **Hide**. Bring it back from the
  menu of another part of that plugin, or under **Hidden parts** on the
  plugin's page.
- **Stopped?** If a plugin's code keeps failing, Glyph stops it and says so.
  Switching it off and on starts it again.
- Anything a plugin adds says where it comes from: its sections carry its
  name and a puzzle icon, its toasts start with its name, its menu entries
  have the puzzle icon.

## Make your own

A theme is one `glyph-plugin.json` file in a GitHub repository that has the
topic `glyph-plugin`. Once both are in place, the theme shows up under
**Community**. [Make plugins](../plugins/README.md) explains everything, from
the [quickstart](../plugins/quickstart.md) to [how Glyph applies a
theme](../plugins/how-it-works.md).

```json
{
  "schema": 1,
  "id": "midnight-coral",
  "name": "Midnight Coral",
  "version": "1.0.0",
  "author": "your-name",
  "kind": "theme",
  "theme": {
    "accent": "#ff7a6b",
    "glow": ["#06103a", "#2a4fd6", "#ff9b8a"],
    "base": "#020308"
  }
}
```

For extensions, start with [Extensions](../plugins/extensions.md) and
[Settings, menus and texts](../plugins/settings-ui.md). The
[API reference](../plugins/api.md) lists what code can do today.
