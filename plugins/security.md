---
description: Plugins are made by other people. What Glyph checks, what it does not, and how it keeps plugins from doing harm.
---

# Trust and safety

## Plugins are other people's work

Plugins are made by their authors, not by Glyph. Glyph has nothing to do with
them and **cannot say whether a plugin is good or bad. You install plugins at
your own risk.** Glyph says this in three places:

- a note on the Plugins page and on every plugin's detail view,
- the same note on [glyph.my/plugins](https://glyph.my/plugins), with a warning
  above **Install in Glyph** that names the author,
- a confirmation before the **first install** of each plugin: "Install a
  plugin by someone else?" with **Install anyway** and **Cancel**. **Don't
  show this again** turns it off (setting `plugins.skip_install_warning`).

### Plugins made by Glyph

Plugins whose repository belongs to the `glyphmusic` organisation on GitHub
are Glyph's own. They show a **By Glyph** chip, install without the warning
(also when an update asks for more, except for clipboard access), and their detail view says they are made
by Glyph instead of the own-risk note. "What it does" still lists everything
they may do. Glyph decides this from the repository owner only (any case,
exactly `glyphmusic`, so `glyphmusic-fake` does not count), never from the
`author` field. Plugins from the plugins folder or a `.zip` are never Glyph's
own. A bundle installs without the warning only if every plugin it brings is
Glyph's own too.

## What "Listed" means, and what it doesn't

| Listed means | Listed does not mean |
| --- | --- |
| the manifest at a pinned commit passed every rule | anyone judged how it looks or works |
| Glyph installs exactly that commit | the author is trustworthy |
| a maintainer merged the pull request | Glyph recommends it |

**Community** plugins skip even that: they come straight from a repository
with the topic, read from its newest commit.

## What a theme can do

A theme is a JSON file with a few colours. Glyph never runs anything from it:

- **No code.** Glyph reads exactly the documented fields. Unknown fields are
  ignored; nothing in the file is executed or interpreted.
- **Checked values.** Every colour must be `#rrggbb`, text fields have length
  limits, the id may only contain `a-z`, `0-9` and `-`, and the file may be at
  most 256 KiB. A file that breaks a rule is refused.
- **No paths from outside.** The id becomes a folder name only after it passed
  the id rule, so a manifest can't write anywhere but `<data>/plugins/<id>/`.
  The folder name must match the id when Glyph reads it back.
- **Readable by force.** The background colour must stay near black, so a theme
  can't make Glyph's text unreadable.
- **No network access of its own.** A theme can't make Glyph contact anyone.
- **No silent takeover.** Updates must come from the same repository as the
  installed plugin, and another repository can't replace a plugin by reusing
  its id.

The worst a theme can do is look bad. Remove it with the bin icon; if it was
in use, Glyph switches back to the default theme.

## Extensions without code

Texts (`strings`) and hidden rows (`hide`) contain no code either, so they may
come from **Community** like themes. Their limits:

- The install warning, the plugin pages, the account and the assistant access
  can't be reworded or hidden (`plugins.*`, `account.*`, `mcp.*`).
- Switching the plugin off or removing it brings back every text and row.

The worst such a plugin can do is mislabel something; that is why the install
warning still applies.

## Plugins with code

Code is a different matter, so it gets stricter rules:

- **Listed only.** Code installs only from the index, where each version is
  pinned to a commit and a maintainer merged it. The topic alone is not
  enough. Plugins in your own plugins folder (local) also run: you put them
  there.
- **A sandbox.** The code runs inside Glyph, on its own thread: a script in a
  JavaScript engine (QuickJS), WebAssembly in an interpreter (wasmi). It has no access to files, the system, other programs or
  Glyph's memory. The only way out is a JSON call to Glyph, and Glyph answers
  only what the plugin's permissions allow.
- **Permissions shown before install.** "Run its own code", "Control playback
  and the queue, and see what plays", "Read and change your playlists …",
  "Search music", "Read and change Glyph's settings …", "Contact
  api.example.com". The warning lists each one on first install, and the
  **Don't show this again** box doesn't skip that code confirmation.
- **Updates that want more ask again.** A new permission or host stops the
  automatic update until you agree.
- **Network per host.** `net.fetch` reaches only the hosts the manifest names,
  over https, without following redirects and without cookies. A plugin
  without the `network` permission can't send anything anywhere: what it sees
  stays on your device.
- **What settings access can't touch.** API keys, passwords, the server
  address, device-bound values and where Glyph updates itself from are never
  readable or writable by plugins.
- **Budgets.** Every event has a work budget, memory is capped at 64 MiB,
  storage at 1 MiB. A plugin that keeps failing is stopped and named.
- **Off switch.** Every extension can be switched off without removing it;
  anything it added to Glyph (settings sections, menu entries, toasts) names
  it, so you know which plugin to blame.

Even so, the principle holds: Glyph checks the rules, not the intent. A
plugin with the `library` and `network` permissions could send your playlists
to its host, which is exactly what its warning says. You install at your own
risk.

## Marking songs and drawing HTML

The `songs` permission lets a plugin read details of songs Glyph shows (title,
artist, album, length, whether it is liked or downloaded, cover address,
source, ISRC, link) and change how songs look in lists. The install warning
names it ("Read song details (downloaded, liked, cover) and change how songs look in lists"). Rules:

- **HTML is rewritten, never passed on.** Glyph reads the HTML of a song mark or
  a plugin page into a short list of safe tags (`span`, `div`, `b`, `i`, …),
  and writes it out again. A `<script>`, a link, an `onclick` or any other tag
  or attribute is refused, and the plugin gets an error.
- **Styles are checked.** An inline `style` is at most 500 characters and may
  not use `url()`, `@`, braces or escapes. A picture in the HTML must be one of the
  plugin's own look files, so nothing loads from the web.
- **Clipped.** Plugin HTML is drawn in a box that is cut off at its edge. It
  cannot cover the player, a menu, a dialog or anything outside the cover or the
  row it belongs to. Plugin page HTML stays inside the plugin's page.
- **Limits.** Up to 5000 marked songs and 50 rules per plugin, 4000 characters
  of HTML per piece, 64 KB for a page. A page button sends the plugin an event,
  nothing else.
- **Bundles show everything.** The install warning of a bundle lists the code
  and the permissions of every plugin it brings. Each of them has its own
  checks, code from repositories nobody checked is still refused, and removing
  the bundle removes only the plugins it installed.

## Slots: a plugin's own HTML

A plugin can put its own HTML and CSS into fixed places ([slots](slots.md)):
Home, the sidebar, the player bar, Now Playing, Search, the Library, its own
page and its settings page. The plugin's details list every slot under *What
it does*. Each slot is locked:

- **Its own empty origin.** The slot is a sandboxed frame. It can't reach
  Glyph's page, its storage, cookies, the account or the login, and it can't
  open windows, leave the frame, follow links or send forms.
- **No scripts but Glyph's.** Its content policy runs exactly one script:
  Glyph's small bridge, which reports the content's height and which element
  with `data-action` was pressed. The plugin's own scripts and `onclick`s
  never run; `ui.slot` refuses `<script>`, frames, `<meta>`, `<link>`, `<base>`,
  forms and `javascript:` outright.
- **No network.** Pictures and fonts must be inside the HTML (`data:`). The
  content policy blocks every other address, so a slot can't send anything
  anywhere.
- **Messages only.** A press reaches the plugin as a `slot` event with the
  action and the values of the slot's own fields, nothing else. What happens
  then is up to the plugin's code, inside its permissions.
- **Sized and placed by Glyph.** A slot is as tall as its content up to a
  limit per place (56 pixels in the player bar), so it cannot cover the
  player, a menu or a dialog.

## What your installs reveal

- Loading the catalog talks to GitHub only (`raw.githubusercontent.com`,
  `api.github.com`), without a login. GitHub sees your IP address and Glyph's
  version, as with any website.
- Signed out, your installed plugins stay on your device. Glyph does not report
  what you use. It asks the Glyph server for public download counts and for
  plugins to [install automatically](how-it-works.md#automatic-installs).
- Signed in, plugins sync across your devices (turn off **Sync across devices**
  on a plugin to keep it on one). The server then stores which plugins you have
  and counts your account once in each plugin's download number. Your own
  plugins with code (from a `.zip` or made by AI) arrive switched off until you
  turn them on. Listed plugins arrive switched on or off as you had them.
  Plugins that ask for the clipboard are not installed by sync.
- Plugin code may contact the hosts its warning named.

## Report a plugin

- A problem with a plugin's content: contact the author through its
  repository (issues).
- A listed plugin that breaks the rules or is harmful: open an issue on
  [glyphmusic/plugins](https://github.com/glyphmusic/plugins/issues). It can be
  removed from the index; Glyph then no longer offers it.
- A plugin that abuses GitHub (spam, malware, impersonation): report it to
  GitHub with **Report repository** on the repository page.
- A way a manifest could make Glyph misbehave: that's a security problem in
  Glyph. Report it privately to the contact in
  [glyph.my/.well-known/security.txt](https://glyph.my/.well-known/security.txt),
  not in a public issue.

## Service credentials and managed calls

Plugins use user-supplied service credentials declared as secret settings
fields; they never inherit Glyph's Last.fm key or account/server tokens.
Required fields keep the code stopped until setup is complete. See
[Services and keys](services.md) for storage, network boundaries and limits.

The host accepts an explicit list of function names and rechecks permissions
at the app boundary. Stale runtime generations cannot execute queued calls.
UI searches share the service budget with API searches. Direct network calls
cannot reach local/private addresses or Glyph server destinations, and use
neither environment proxies nor the app's authenticated HTTP client.
Normal host actions still obey server authentication, quotas and bans. Server
policy must never trust plugin identity headers supplied by the client.
