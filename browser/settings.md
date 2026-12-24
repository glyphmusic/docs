---
description: Complete reference for every option and direct URL inside glyph://settings in Glyph Browser.
---

# Settings reference (`glyph://settings`)

Glyph Browser's settings live in a built-in tab styled to match Glyph Music. Press **`Ctrl ,`** or enter **`glyph://settings`** in the address bar.

## Direct settings URLs

| URL | Opens |
| --- | --- |
| `glyph://settings` | **General** settings |
| `glyph://settings/id` or `glyph://id` | **Glyph ID** account, sync, devices, and server |
| `glyph://settings/music` | **Glyph Music** local handoff and polling |
| `glyph://settings/shortcuts` | **Shortcuts** keyboard reference |
| `glyph://settings/about` | **About** version and official Glyph links |

## General (`glyph://settings`)

| Setting | Options / Behavior |
| --- | --- |
| **Search engine** | A list with each engine's icon: **DuckDuckGo**, **Brave**, **Startpage**, **Google**, **Bing**, **Ecosia**, **Qwant**, **Kagi**, **Mojeek** or **Perplexity**, for address-bar and start-page web searches. |
| **Reopen tabs** | Restore open tabs automatically the next time Glyph Browser launches. |
| **Logo, Back, Forward, Reload, Home** | Switch each part of the top bars off for a lighter browser. The keyboard shortcuts keep working. |
| **Music links** | Automatically spot supported music URLs and show the one-click **Play in Glyph** action in the toolbar. |
| **Font** | Pick the interface typeface: **Figtree**, **Onest**, or **Inter** (live visual cards). |
| **Icons** | Choose **Filled** (default, with thicker stroke fallback on stroke-only icons) or **Outline** icons across the chrome. |

## Glyph ID (`glyph://settings/id`)

| Setting | Options / Behavior |
| --- | --- |
| **Sign in** | Start a pairing code (`Show pairing code`) or open a same-origin sign-in tab (`Sign in in a tab`). |
| **Bookmark sync** | Turn encrypted `browser_bookmark` sync on or off across signed-in Glyph Browsers. |
| **Approve a device** | Enter an 8-character pairing code from another Glyph app to approve it. |
| **Signed-in devices** | Inspect active devices and remove devices from your account. |
| **Glyph server** | Set a custom self-hosted Glyph server URL (defaults to `https://glyph.my`). |

## Glyph Music (`glyph://settings/music`)

| Setting | Options / Behavior |
| --- | --- |
| **Connect to Glyph Music** | On by default. Off: the browser never talks to the Glyph Music app. |
| **Glyph Music** | Shows whether it is running on this device, with **Check**, and **Open** when it is not. |
| **Watch player** | Check in the background for a running Glyph Music, so the toolbar dot stays current. |
| **Local channel** | The address used on this computer only, `127.0.0.1:47613`. |

## About (`glyph://settings/about`)

Shows the current Glyph Browser version and quick links to **[browser.glyph.my](https://browser.glyph.my)**, **[id.glyph.my](https://id.glyph.my)**, **[music.glyph.my](https://music.glyph.my)**, **[docs.glyph.my](https://docs.glyph.my)**, **[errors.glyph.my](https://errors.glyph.my)**, and privacy details.

## Service domain (config file only)

Every Glyph link in the browser (About, Glyph ID, docs, error help) goes to
one site, `glyph.my` by default, and that site decides where each link
leads. To change it, put `service_domain = "example.org"` in `config.toml` in
the browser's config folder and restart. It is separate from the Glyph server
above and has no switch in Settings.
