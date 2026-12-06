---
description: Try your plugin in Glyph before you publish it, check it with the validator, and preview it on the website.
---

# Test your plugin

You can see and check a plugin completely on your own machine. Nobody else
sees it until you add the `glyph-plugin` topic.

## 1. Use it in Glyph as a local plugin

Glyph treats any folder in its plugins folder that has a `glyph-plugin.json`
but no `origin.json` as a **local** plugin.

1. Open **Settings › Plugins**. At the bottom, under **Plugins folder**, click
   **Open folder**. (It is `<data>/plugins`; see the table below.)
2. Create a folder named **exactly like your `id`**, for example
   `midnight-coral`.
3. Put your `glyph-plugin.json` in it:

   ```
   plugins/
   └── midnight-coral/
       └── glyph-plugin.json
   ```

4. Click **Reload** next to **Open folder**.

Your plugin appears under **Installed** with *local* in its line. Click
**Use**, or pick its swatch in **Settings › Appearance › Colour theme**.

### Or install it as a .zip

Pack your plugin folder as a `.zip` (the `glyph-plugin.json` at the top of the
`.zip` or in its one folder, with its `.wasm` and look files). Then do one of
these:

- drag the `.zip` onto **Settings › Plugins**,
- click **Install from .zip** at the bottom of **Settings › Plugins**
  (works on phones too),
- or drop the `.zip` into the plugins folder: Glyph installs it within a few
  seconds and removes the `.zip`. If it is broken, it stays and Glyph says why.

Glyph checks everything first (the manifest, the code, every look file) and
shows the own-risk warning. The plugin shows as *local*. A new `.zip` with the
same `id` replaces it and keeps its settings.

### Let an AI assistant make it

With **Settings › Integrations › AI assistants** on and plugins allowed, an
assistant can make a plugin for you and install it on this Glyph:

1. `check_own_plugin`: Glyph checks the plugin and says what is wrong.
2. `install_own_plugin`: Glyph installs it as a local plugin, at once.

Both take the plugin as `zip_base64` (a base64 `.zip`), as `files` (path ->
text, binary files as `base64:<data>`) or as `path` (a `.zip` on the device).
A plugin with code is installed but stays off until you turn it on.

### The edit loop

Keep the file open in your editor next to Glyph:

1. change a colour, save,
2. click **Reload** in Glyph.

**Reload** reads the folder again and, when your theme is the one in use,
applies it again (the glow fades over to the new colours). No restart needed.

| System | Plugins folder |
| --- | --- |
| Windows | `%APPDATA%\glyph\plugins` |
| macOS | `~/Library/Application Support/glyph/plugins` |
| Linux | `~/.local/share/glyph/plugins` (or `$XDG_DATA_HOME/glyph/plugins`) |
| any | `$GLYPH_DATA_DIR/plugins`, if you set `GLYPH_DATA_DIR` |

### If it doesn't appear

Glyph skips a folder silently when:

- the folder name and the `id` differ,
- the file isn't valid JSON or breaks a rule (run the validator below),
- the file isn't called exactly `glyph-plugin.json`.

### When you are done

Delete your local folder (or click the bin next to the plugin) before you
install the published version from GitHub. Installing over a local folder
turns it into the GitHub plugin and leaves your files in it behind.

## Extensions with code

The same folder holds the code. Put the built module where `main` points,
relative to the folder:

```
plugins/
└── now-playing-toast/
    ├── glyph-plugin.json      "main": "plugin.wasm"
    └── plugin.wasm
```

Local plugins run their code without being listed. A script (`"main": "main.js"`)
needs no build: edit the file and click **Reload**. For WebAssembly, the loop:

1. build (`cargo build --release --target wasm32-unknown-unknown`) and copy
   the `.wasm` into the folder (a symlink or a build script saves the copy),
2. click **Reload**: Glyph stops the old code, reads the folder again and
   starts the new code with a fresh `ready` event,
3. open the plugin's detail view (click its name under **Installed**): the
   **Log** section shows the last lines your code logged
   (`glyph::info`, `glyph::warn`) and why it stopped, if it did.

Things to try every time:

- switch the plugin off and on (its switch under **Installed**),
- change each of its settings rows, press each button, pick its song menu
  entry on a song,
- play, pause and skip songs if it has the `playback` permission,
- turn off the network or block its host: every call should fail softly,
- restart Glyph: what you stored with `storage.set` should still be there.

A plugin that keeps failing is stopped after three failures in a row; the
detail view says why ("took too long" means an event used up its budget,
usually a loop that never ends).

## 2. Check it with the validator

`validate.mjs` runs the exact rules Glyph uses. It needs Node.js 20 or newer
and nothing else.

```sh
curl -fsSLO https://raw.githubusercontent.com/glyphmusic/plugins/main/scripts/manifest.mjs
curl -fsSLO https://raw.githubusercontent.com/glyphmusic/plugins/main/scripts/validate.mjs
node validate.mjs                      # ./glyph-plugin.json
node validate.mjs themes/*/glyph-plugin.json
node validate.mjs https://raw.githubusercontent.com/you/glyph-midnight-coral/HEAD/glyph-plugin.json
```

A valid file prints a summary with its colours (as coloured blocks in a
terminal that supports it). For extensions it lists code, permissions, hosts,
settings, menus and texts, and checks that the `main` file (`.js` or `.wasm`)
exists next to a local manifest and is UTF-8 text or a WebAssembly module:

```
✓ glyph-plugin.json: Midnight Coral 1.0.0 (id midnight-coral, theme)
  accent  #ff7a6b
  glow    #06103a  #2a4fd6  #ff9b8a
  base    #020308
```

A broken one lists every problem and exits with code 1:

```
✗ glyph-plugin.json
  - version must be a semantic version like 1.0.0
  - theme.base must stay near black: each channel at most #24 (got #303030)
```

All messages are explained in the [manifest reference](manifest.md#rules).

### Screenshots and a searchable API

Glyph answers this itself over MCP. Connect an assistant to the app
(Settings › Integrations › AI assistants) and it gets:

- `plugin_api_search`: everything a plugin can use or change. Manifest
  fields, permissions, functions, events, look parts, style sheet hooks and
  variables, icon names, Glyph's text keys and these docs.
- `check_own_plugin` and `install_own_plugin`: check and install the plugin.
- `screenshot`: a picture of Glyph as it shows now, after opening any page
  or the plugin's own pages (`plugin`, `plugin_settings`, `plugin_options`).
  Plugin code runs in the app, so code is tested too.

They need nothing but Glyph. The
[template](https://github.com/glyphmusic/plugin-template)'s `AGENTS.md`
walks an AI assistant through the whole loop.

Two scripts do the same without the app, in the browser demo or in CI. Both
need Node.js 22 and nothing else.

```sh
curl -fsSLO https://raw.githubusercontent.com/glyphmusic/plugins/main/scripts/api.mjs
curl -fsSLO https://raw.githubusercontent.com/glyphmusic/plugins/main/scripts/preview.mjs
node api.mjs spacing                  # everything about spacing
node api.mjs toast --kind function    # the function, its arguments and permission
node api.mjs "liked songs" --kind text   # Glyph's text keys for strings and hide
node preview.mjs                      # PNGs of this plugin inside Glyph, in ./preview
```

`preview.mjs` opens the plugin in Glyph's demo app in a headless Chrome,
Edge or Chromium and saves the home page, a list, the player, the plugin's
settings and its own page, at computer and phone size. It needs the demo app
running (`npm --prefix glyph-ui run dev` in a clone of
[glyphmusic/apps](https://github.com/glyphmusic/apps), or `--app <url>`).
The plugin's code does not run in the demo, so test code in Glyph itself.

For AI assistants without the app there is also `mcp.mjs`, an MCP server
with the same three tools (`search_plugin_api`, `validate_plugin`,
`preview_plugin`, which sends the screenshots back as images). Put it next to
the other scripts and add it to the assistant, started in the plugin's
folder:

```sh
claude mcp add glyph-plugin -- node mcp.mjs --apps path/to/glyph-apps
```

With `--apps` (a clone of glyphmusic/apps, after `npm ci` in its `glyph-ui`)
it starts the demo app by itself when it is not running.

## 3. Let GitHub check every push

The [template](https://github.com/glyphmusic/plugin-template) includes
`.github/workflows/validate.yml`. It downloads the same validator and runs it
on every push and pull request, and fails while the `id` is still
`change-me`. A red cross in your repository means Glyph won't accept the
file; the log of the failed step names the problem.

No template? Copy the workflow file into `.github/workflows/` of your
repository.

## 4. In your editor

Add the `$schema` line to your manifest:

```json
"$schema": "https://raw.githubusercontent.com/glyphmusic/plugins/main/schema/glyph-plugin.schema.json"
```

VS Code, JetBrains IDEs, Zed and most other editors then complete field names
and underline mistakes as you type, including settings rows and permissions.
The schema can't express every rule (the near-black limit for `base`, unique
row ids, protected text keys), so still run the validator.

## 5. After publishing

Once the topic is on your repository:

1. Wait a few minutes (GitHub's search needs a moment to pick up new topics).
2. In Glyph, open **Settings › Plugins › Browse** and click **Refresh**.
3. Search for your theme's name. It should be under **Community**.
4. Open `https://glyph.my/plugins/<your id>` in a browser. The page should show
   your colours, and **Install in Glyph** should open Glyph on your plugin.

Not there? See [Troubleshooting](troubleshooting.md).
