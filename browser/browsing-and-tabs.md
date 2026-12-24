---
description: Use Glyph Browser's minimal start page, Web and Music search, tabs, bookmarks, keyboard shortcuts, and Android webview controls.
---

# Browsing, tabs and start page

## Start page

Every new tab opens on a minimal start page:

* the **Glyph compass mark** on Glyph Music's glow background
* a **search bar** whose leading icon switches between **Web** (searches with your chosen search engine) and **Music** (sends the search straight to Glyph Music on your computer)
* your own **shortcuts**. The start page begins empty: click **+ Add shortcut**, give it a name and address, and press Enter. Right-click a shortcut to change or remove it. Up to 12 shortcuts.

Each shortcut and tab shows the site's icon, saved on this device so it shows at once next time.

## Address bar and navigation

The top toolbar provides Back, Forward, Reload/Stop, Home, the unified address/search bar, the **Glyph** panel toggle, and the browser menu.

* Entering a domain or URL navigates directly (`https://` is added automatically when omitted; `localhost` and local IPs allow `http://`).
* Entering plain keywords searches with your default search engine. Ten are built in: **DuckDuckGo**, **Brave**, **Startpage**, **Google**, **Bing**, **Ecosia**, **Qwant**, **Kagi**, **Mojeek** and **Perplexity**. Pick one under `glyph://settings`; each shows a short line about what it is good for.
* Entering internal `glyph://` addresses opens built-in browser pages (see [Built-in pages](#built-in-pages)). `about:history` and the like work too.
* Clicking links that use `target="_blank"` or `window.open(...)` opens them cleanly in a new tab instead of spawning popup windows.

## Tabs and bookmarks

* **Like Chrome:** drag a tab sideways to move it, middle-click a tab to close it, and double-click the empty tab strip for a new tab. Right-click a tab for **New tab to the right**, **Reload**, **Duplicate**, **Bookmark tab**, **Close**, **Close other tabs**, **Close tabs to the right** and **Reopen closed tab**.
* **Reopen closed tabs:** `Ctrl Shift T` brings back the last closed tab (up to 25).
* **Zoom:** `Ctrl +` / `Ctrl -` / `Ctrl 0`, or the zoom row in the menu. A small percentage pill shows in the address bar while a page is zoomed; click it to reset.
* **Find in page:** `Ctrl F` opens a find bar above the page. `Enter` jumps to the next match, `Shift Enter` to the previous one.
* **Print:** `Ctrl P` or **Print** in the menu.
* **Tab persistence:** **Reopen tabs** (on by default, under `glyph://settings`) restores your open tabs on launch.
* **Bookmarks:** click the star icon in the address bar on any page to bookmark or unbookmark it. Bookmarks show in the browser menu and on `glyph://bookmarks`.
* **Local history:** browsing history and recent pages always remain strictly local on your device, even when Glyph ID bookmark sync is turned on.
* **Right-click menus:** on Windows, a right-click inside a page opens Glyph's own menu instead of the webview's, so a site cannot hide it: open a link in a new tab, copy its address, open or copy a picture, go back or forward, reload, bookmark, or **Play in Glyph Music** for links to songs and videos. Selected text can be searched on the web or in Glyph Music. Right-click a tab, a bookmark or a shortcut for the things you can do there. A right-click inside a text field gives Cut, Copy, Paste and Select all.

## Keyboard shortcuts

Shortcuts apply when the browser frame has focus so websites keep their own keyboard bindings while you type inside a page.

| Key | Action |
| --- | --- |
| `Ctrl T` / `Ctrl N` | Open a new tab |
| `Ctrl W` / middle click | Close the current tab |
| `Ctrl Shift T` | Reopen the last closed tab |
| `Ctrl Tab` / `Ctrl Shift Tab` | Next / previous tab (also `Ctrl PgDn` / `Ctrl PgUp`) |
| `Ctrl 1` to `Ctrl 8` / `Ctrl 9` | Go to that tab / the last tab |
| `Ctrl L` | Focus the address bar |
| `Ctrl R` / `F5` | Reload the active tab |
| `Ctrl F` | Find in page |
| `Ctrl +` / `Ctrl -` / `Ctrl 0` | Zoom in / out / reset |
| `Ctrl D` | Bookmark the page |
| `Ctrl H` | Open `glyph://history` |
| `Ctrl Shift O` | Open `glyph://bookmarks` |
| `Ctrl P` | Print |
| `Ctrl Shift G` | Toggle the Glyph side panel |
| `Ctrl ,` | Open `glyph://settings` |
| `Alt ←` / `Alt →` | Go back / forward |
| `Alt Home` | Go to the start page |
| `Esc` | Stop loading, or close the open menu or find bar |

## Built-in pages

Like `chrome://` pages, Glyph Browser has its own `glyph://` pages. `glyph://about` lists them all.

| Address | What it shows |
| --- | --- |
| `glyph://about` | List of all built-in pages |
| `glyph://version` | Browser version, engine (WebView2 / WebKit), Tauri version, platform, Glyph server and user agent |
| `glyph://history` | Recent pages by day, with search, remove and **Clear history** |
| `glyph://bookmarks` | All bookmarks with search and remove |
| `glyph://internals` | Debug view: open tabs (state, zoom, history), Glyph ID and Glyph Music status, local storage keys and sizes, current settings, and **Copy as JSON** for bug reports |
| `glyph://settings` | Settings (see [Settings](settings.md)) |

## Android behavior

On Android, the browser chrome runs in the native app shell while each tab uses a native `android.webkit.WebView` layered cleanly above it:

* Pressing Android's system **Back** button steps back through the active tab's page history before exiting the app.
* Tabs, bookmarks, and Glyph ID settings share the same layout and controls as desktop.
