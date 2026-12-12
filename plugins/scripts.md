---
description: Write Glyph plugins as plain JavaScript. No compiler, no build step. The glyph object, events, commands, menus, your own page, a title bar button, marks on songs and skip rules, with full examples.
---

# Scripts

The easiest way to give a plugin code: one JavaScript file. Glyph runs it
as it is. Nothing to install, nothing to build. Needs Glyph 0.15.4.

A script can do everything a [WebAssembly](extensions.md) plugin can: the
same functions, the same events, the same [permissions](api.md#permissions)
and the same limits. Pick WebAssembly only if you want Rust or another
compiled language.

## The smallest script

`glyph-plugin.json`:

```json
{
  "schema": 2,
  "id": "hello-song",
  "name": "Hello Song",
  "version": "1.0.0",
  "min_app": "0.15.4",
  "kind": "extension",
  "main": "main.js",
  "permissions": ["playback"]
}
```

`main.js`, next to it:

```js
glyph.on("track", (e) => {
  if (e.song) glyph.toast("Now: " + e.song.title);
});
```

Open **Settings › Plugins**, click **Open folder** under **Plugins folder**,
and put both files in a folder named like the `id` (`hello-song`). Click
**Reload**, then turn the plugin on. After each change to `main.js`, click
**Reload** again. Errors and `console.log` lines show under the
plugin.

## The `glyph` object

Every function in the [API reference](api.md) works through `glyph.call`:

```js
const state = glyph.call("player.state");
glyph.call("queue.add", { query: "Daft Punk One More Time", next: true });
```

Shorter: each group is an object, and the main argument can come first.

```js
glyph.player.state();
glyph.player.volume(40);                 // { volume: 40 }
glyph.queue.add("One More Time", { next: true });
glyph.library.sort_playlist(id, "artist");
glyph.storage.set("count", 3);
glyph.storage.get("count");              // 3
glyph.ui.toast("Hi");
```

Calls wait for Glyph's answer and return it. A call that fails throws an
`Error` with Glyph's message, so wrap risky calls in `try`.

Helpers:

| Helper | Does |
| --- | --- |
| `glyph.toast(text, error)` | shows a short note with your plugin's name |
| `glyph.search(query, limit)` | searches music (permission `search`) |
| `glyph.fetch(url, { method, headers, body, credentials })` | `net.fetch` (permission `network`, declared hosts only); `credentials` works as in [Services and keys](services.md#use-a-key-without-reading-it) |
| `glyph.text(key)` | one of your `strings` in the user's language |
| `glyph.after(ms, f)` / `glyph.every(ms, f)` | runs `f` once / again and again; returns an id |
| `glyph.cancel(id)` | stops a timer |
| `setTimeout`, `setInterval`, `clearTimeout`, `clearInterval` | the same, the usual way |
| `console.log`, `console.warn`, `console.error` | lines in the plugin's log |

## Events

```js
glyph.on("track", (e) => { /* e.song */ });
glyph.on("track_end", (e) => { /* e.reason: "finished" or "skipped" */ });
glyph.on("*", (e) => console.log(e.type));   // every event
```

Short forms for events with an `id`:

```js
glyph.onAction("refresh", () => { /* a button in your settings */ });
glyph.onSetting("enabled", (e) => { /* e.value */ });
glyph.onMenu("block", (e) => { /* e.song, e.playlist, e.artist or e.album */ });
glyph.onCommand("sleep", () => { /* quick search or its shortcut */ });
glyph.onPage((e) => { /* e.action: "open", a button id or a data-action, e.row */ });
glyph.onSongs((e) => { /* e.songs: the songs a list shows (permission songs) */ });
glyph.onSlot("save", (e) => { /* e.action, e.value, e.values: a press in your slot */ });
```

All events and their fields: [API reference › Events](api.md#events).

## Commands and shortcuts

List them in the manifest ([`commands`](manifest.md#commands)). They show in
the quick search (Ctrl+K). One can have a keyboard shortcut.

```json
"commands": [
  { "id": "sleep_30", "label": "Sleep timer: 30 minutes", "shortcut": "ctrl+alt+s" }
]
```

```js
glyph.onCommand("sleep_30", () => glyph.after(30 * 60_000, () => glyph.player.pause()));
```

## Menus

Entries in the song, playlist, artist and album menus
([`menus`](manifest.md#menus)):

```json
"menus": [{ "id": "dedupe", "menu": "playlist", "label": "Remove duplicates" }]
```

```js
glyph.onMenu("dedupe", (e) => {
  const { removed } = glyph.library.dedupe_playlist(e.playlist.id);
  glyph.toast(removed + " removed");
});
```

## Your own page

Add [`page`](manifest.md#page) to the manifest and your plugin gets an entry
in the sidebar. Fill it with `ui.page`: a text, then rows with a title, a
second line, a value and up to 4 buttons. Plain text only.

```js
function show() {
  glyph.ui.page({
    text: "Songs you skipped today.",
    empty: "Nothing yet.",
    rows: skipped.map((s, i) => ({
      id: String(i), title: s.title, subtitle: s.artist,
      actions: [{ id: "play", label: "Play" }],
    })),
  });
}

glyph.onPage((e) => {
  if (e.action === "open") show();
  if (e.action === "play") glyph.player.play_song({ ref: skipped[Number(e.row)].ref });
});
```

Call `ui.page` again any time: an open page updates at once.

A page can also show free content with `html` (headings, text, lists, tables
and buttons). Put `data-action="id"` on a tag and a click on it sends you a
`page` event with that `action`:

```js
glyph.ui.page({ html: '<h2>Now</h2><button data-action="refresh">Refresh</button>' });
glyph.onPage((e) => { if (e.action === "refresh") update(); });
```

Glyph rewrites the HTML into safe tags first; the list is in
[API reference › Page HTML](api.md#page-html).

## A button in the title bar

Set `"topbar": true` in [`page`](manifest.md#page) (needs Glyph 0.16.0) and
your plugin gets a button in the title bar, beside the status marks. It opens
your page. Show a short status next to it with `glyph.ui.status`:

```js
glyph.ui.status("Live");                                        // a short text
glyph.ui.status({ text: "3", icon: "play", color: "accent", tip: "3 songs played" });
glyph.ui.status(null);                                          // nothing
```

The text looks like a tag and has up to 24 characters.

### Example: a counter in the title bar

`glyph-plugin.json`:

```json
{
  "schema": 3,
  "id": "play-counter",
  "name": "Play Counter",
  "version": "1.0.0",
  "min_app": "0.16.0",
  "kind": "plugin",
  "main": "main.js",
  "permissions": ["playback"],
  "page": { "title": "Played", "topbar": true, "icon": "play" }
}
```

`main.js`:

```js
let count = 0;

function show() {
  glyph.ui.page({
    title: "Played",
    html: "<h2>" + count + " songs</h2><button data-action=\"reset\">Start again</button>",
  });
}

glyph.on("track", (e) => {
  if (!e.song) return;
  count++;
  glyph.ui.status({ text: String(count), icon: "play", tip: count + " songs played" });
});

glyph.onPage((e) => {
  if (e.action === "open") show();
  if (e.action === "reset") { count = 0; glyph.ui.status(null); show(); }
});
```

Every new song adds one to the number beside the button. Click the button to
open the page, and **Start again** to count from zero.

## Mark songs

With the `songs` permission (needs Glyph 0.16.0) your plugin can read song
details (`downloaded`, `cover`, `source`, `isrc`, `link`) and change how songs
look in lists: a badge on the cover, a tag next to the title, your own text, a
colour, or hide a song.

```js
const song = glyph.songs.info(ref);              // a song, or null
glyph.songs.mark(ref, { tag: "Mine" });          // one song
glyph.songs.mark([ref1, ref2], { dim: true });   // many songs
glyph.songs.mark(ref, null);                     // take the mark away
glyph.songs.clear();                             // all marks and rules
glyph.onSongs((e) => { /* e.songs: what a list shows now */ });
```

A **rule** marks every song that fits, now and later. You need no event for
it:

```js
glyph.songs.rules([
  { when: { explicit: true }, deco: { dim: true } },
  { when: { artists: ["Some Artist"], max_s: 60 }, deco: { hide: true } },
]);
```

All decoration fields and rule parts: [API reference › Mark
songs](api.md#mark-songs--songs).

### Example: a "Saved" badge on downloaded songs

`glyph-plugin.json`:

```json
{
  "schema": 3,
  "id": "saved-badge",
  "name": "Saved Badge",
  "version": "1.0.0",
  "min_app": "0.16.0",
  "kind": "plugin",
  "main": "main.js",
  "permissions": ["songs"]
}
```

`main.js`:

```js
glyph.songs.rules([
  {
    when: { downloaded: true },
    deco: { badge: { text: "Saved", icon: "download", at: "top-left" } },
  },
]);
```

That is all. Every downloaded song gets a **Saved** badge on its cover, in
every list.
Styling the badge more (`color`, `background`), or adding HTML, is in the
API reference.

## Skip rules

Tell Glyph which songs to skip, and it does it by itself as they come up:

```js
glyph.player.skip({
  artists: ["Some Artist"],
  words: ["live", "remix"],
  min_s: 45,          // shorter songs
  explicit: true,
});
glyph.player.skip(null); // no more rules
```

Glyph shows a short note naming your plugin each time, and sends you a
`skipped` event. To stop loops, it skips at most 12 songs in 20 seconds.

## Your own HTML in Glyph (slots)

Declare [slots](slots.md) in the manifest, then fill them. Buttons with
`data-action` send a `slot` event; draw again to answer:

```js
glyph.slot("save", '<button class="accent" data-action="save">Save offline</button>');
glyph.onSlot("save", (e) => { if (e.action === "save") glyph.library.download(); });
glyph.slot("save", null); // empty it
```

## More app actions

Since Glyph 0.16.2 a plugin can also run these, each behind its permission:

```js
glyph.ui.search("daft punk", { filter: "artists" });        // search; run: false only fills the field
glyph.ui.navigate("library");                                // or "playlist", { id }, "queue", "lyrics", …
glyph.queue.play_next(["ref1", "ref2"]);                     // playback: right after this song
glyph.player.radio();                                        // playback: radio from this song ({ artist } or { playlist })
glyph.library.download({ playlist: "p_123" });               // downloads: save a playlist (no argument: this song)
```

Settings that change how Glyph searches and plays are in `settings.set`
(permission `settings`). Account, keys, tokens and server calls are never
available to plugins.

## Links and the clipboard

```js
glyph.ui.open_url("https://example.com/song");   // Glyph asks the user first
glyph.ui.copy("Song - Artist");                   // shows a short note
```

## Limits

- `main.js` is at most 2 MiB of UTF-8 text.
- Requests, replies and events are limited to 4 MiB each. Each startup or
  event can make up to 128 host operations, including logs and rejected calls.
  Glyph [paces repeated events](api.md#limits) to limit sustained processor use.
- 64 MiB of memory. Starting may take 4 seconds, each event 1 second. Time
  spent waiting for Glyph's answers does not count. A script that runs too
  long is stopped, and after a few strikes the plugin is turned off.
- No `import`, no files, no `fetch` other than `glyph.fetch`. Everything goes
  through the `glyph` object, so permissions always apply.
- Promises work. `await` waits for promise jobs, but calls to Glyph already
  answer right away.

## Example

[Rules](https://github.com/glyphmusic/plugins/tree/main/extensions/glyph-rules)
is a full script by the Glyph team: a sleep timer, quiet hours, a block list,
skip rules, playlist tools and its own page, in about 170 lines. Copy it to
start.

The [plugin template](https://github.com/glyphmusic/plugin-template) has a
`main.js` starter and `glyph.d.ts`, so editors like VS Code know every
function.
