---
description: Put your own HTML into fixed places in Glyph, each in a locked box, and let its buttons talk to your plugin.
---

# Slots: your own HTML in Glyph

A **slot** is a fixed place in Glyph where your plugin's code shows its own
HTML and CSS: a button in the player bar, a card on Home, a panel under the
cover on Now Playing. Together with a [look](looks.md) (which restyles
everything) this lets a plugin really change how Glyph looks and works.

Needs Glyph 0.16.2 (`"min_app": "0.16.2"`) and code (`main`).

Glyph pauses CSS animations inside the frame while another window is active.
The frame stays mounted, so switching windows preserves input and scroll state.

## The places

| `place` | Where | Grows up to |
| --- | --- | --- |
| `home.top` | Home, above everything | 800 px |
| `home.bottom` | Home, below everything | 800 px |
| `shell.top` | Above the scrolling desktop page | 96 px |
| `shell.bottom` | Below the scrolling desktop page | 96 px |
| `queue` | In the scrollable desktop queue | 240 px |
| `list` | Under the list header | 800 px |
| `artist` | In the artist page body | 800 px |
| `sidebar` | the bottom of the sidebar, when it is wide (computers) | 320 px |
| `player` | the player bar, next to the playing song (computers) | 56 px |
| `now_playing` | Now Playing, under the controls (computers) | 800 px |
| `search` | the search page while nothing is typed (computers) | 800 px |
| `library` | the library, under its header | 800 px |
| `page` | the top of your own page (needs a `page`) | 800 px |
| `settings` | the top of your page under Settings › Plugins | 800 px |

A slot is as tall as its content, up to that limit. An empty slot (no HTML)
takes no room. One slot per place, eight per plugin.

`shell.top`, `shell.bottom`, `queue`, `list` and `artist` need Glyph 0.18.1
(`"min_app": "0.18.1"`). Each desktop
strip scrolls when the frames together exceed 96 px or 14% of the window
height. These strips stay out of onboarding, plugin management, installation
warnings, the server dashboard and immersive playback.

## In the manifest

```json
{
  "schema": 3, "kind": "plugin", "min_app": "0.16.2",
  "main": "main.js",
  "permissions": ["playback", "downloads"],
  "slots": [
    { "id": "save", "place": "player", "title": "Save for offline" }
  ]
}
```

- `id`: 1-40 of `a-z`, `0-9`, `_` and `-`, unique in the plugin.
- `place`: one of the places above. A place this Glyph does not know means
  the plugin needs a newer Glyph.
- `title` (optional, 40 characters, text or `{ "en": …, "de": … }`): what the
  slot is. Screen readers read it, and the plugin's details list it under
  *What it does*.

A slot needs no permission of its own: the user sees every slot in the
plugin's details before installing it. What its buttons do still needs the
permissions of the functions your code calls.

## Fill it

```js
glyph.slot("save", `
  <style>.row { display: flex; gap: 8px; align-items: center; height: 56px; }</style>
  <div class="row"><button class="accent" data-action="save">Save offline</button></div>
`);

glyph.onSlot("save", (e) => {
  if (e.action === "save") glyph.library.download(); // the playing song
});
```

`glyph.slot(id, html)` (the same as `glyph.ui.slot(id, html)`) replaces what
the slot shows. `null` or an empty text empties it. Call it whenever your
content should change; the slot is drawn again.

## Talk to your plugin

Give any element `data-action="name"`. When the user presses it, your plugin
gets a `slot` event:

```json
{ "type": "slot", "id": "save", "action": "save", "value": "", "values": {} }
```

- `action`: the `data-action` (40 characters at most).
- `value`: the element's `data-value`, or for a field its current value.
- `values`: every field with a `name` in the slot (`input`, `select`,
  `textarea`, up to 50): text as text (500 characters), checkboxes as
  `true`/`false`.

A field with `data-action` (a select, a checkbox, a text field) sends the event
when it changes, for example when the user presses Enter.

```js
glyph.slot("find", `
  <input name="q" placeholder="Search…">
  <select name="f"><option value="all">All</option><option value="artists">Artists</option></select>
  <button data-action="go">Go</button>
`);
glyph.onSlot("find", (e) => {
  if (e.action === "go") glyph.ui.search(e.values.q, { filter: e.values.f });
});
```

## What slot HTML can do

Your HTML and CSS are used as they are, so you can build almost anything that
looks right: cards, grids, pictures, small forms. Glyph adds a few defaults so
plain HTML fits in: Inter (or the system font; for your own font, put it in as `data:`), the text colours, and buttons and fields that look
like Glyph's (`<button class="accent">` uses the accent colour). The CSS
variables `--accent`, `--text`, `--dim`, `--faint`, `--xs`, `--sm` and `--md`
follow the user's theme.

It can't:

- **run scripts.** `<script>`, `onclick` and the like do not run. Buttons only
  send events to your plugin; your plugin decides and draws again.
- **load anything from the internet.** Pictures and fonts must be inside the
  HTML as `data:` addresses. Nothing else loads.
- **leave the box.** Links don't open, forms don't send, it can't open
  windows, and it can't see Glyph's page, your account, cookies or storage.

`ui.slot` refuses HTML with `<script>`, `<iframe>`, `<frame>`, `<object>`,
`<embed>`, `<link>`, `<meta>`, `<base>`, `<form>`, `javascript:`, `@import`,
`http-equiv` or `srcdoc`, and HTML over 64 KB. To open a site, call
`glyph.ui.open_url` from your code (Glyph asks the user first).

## How the box is locked

Each slot is a sandboxed frame with its own, empty origin. Its content policy
allows no network at all and only one script: Glyph's own small bridge, which
reports the content's height and the presses on `data-action` elements. Even
if a check missed something, the frame itself stops it. See
[Trust and safety](security.md).

## Example

[`examples/save-button`](https://github.com/glyphmusic/plugins/tree/main/examples/save-button)
puts a *Save offline* button in the player bar.
