---
description: Connect Glyph Browser to your Glyph ID for encrypted bookmark sync, device management, and custom self-hosted servers.
---

# Glyph ID and bookmark sync

Signing in with [Glyph ID](../glyph-id/README.md) in Glyph Browser is optional. Everything works locally without an account.

## Signing in

Open **`glyph://settings/id`** (or click **Sign in** in the **Glyph** side panel with `Ctrl Shift G`). Two sign-in methods are available:

1. **Show pairing code:** displays an 8-character code (`XXXX-XXXX`). Approve it in Glyph Music (**Settings › Account**), on **[id.glyph.my](https://id.glyph.my)**, or on another signed-in Glyph Browser.
2. **Sign in in a tab:** opens the Glyph ID sign-in page inside a browser tab so you can sign in with a passkey, password, or one-time recovery code.

Once signed in, Glyph Browser shows your `@handle`, avatar, account storage usage, signed-in devices, and connected apps.

## Bookmark sync

**Bookmark sync** under **`glyph://settings/id`** (on by default once you are signed in) syncs your saved bookmarks across signed-in Glyph Browsers:

* Bookmarks sync as `browser_bookmark` items through the same `/v1/sync/push` and `/v1/sync/pull` endpoints used by Glyph Music.
* Sync uses last-writer-wins with deletion tombstones, so adding or removing a bookmark on one device propagates cleanly to your other devices.
* **Privacy boundary:** only bookmarks sync. Open tabs, browsing history, cookies, and webview cache always stay local on each device.

## Managing devices and approving logins

Directly from **`glyph://settings/id`**, you can:

* View all signed-in devices across Glyph Music, Glyph Browser, and Glyph Web, along with your account's device limit.
* **Approve a pairing code** shown in another Glyph app or browser without switching away from Glyph Browser.
* Open **[id.glyph.my](https://id.glyph.my)** for full account management (renaming your `@handle`, managing passkeys and recovery codes, toggling MCP access, or revoking OAuth apps).

## Using a self-hosted Glyph server

By default, Glyph Browser connects to `https://glyph.my` (and routes official links to `id.glyph.my`, `music.glyph.my`, `browser.glyph.my`, `docs.glyph.my`, and `errors.glyph.my`).

To use your own Glyph server:

1. Open **`glyph://settings/id`**.
2. Enter your server address under **Glyph server** (for example `https://music.example.com`) and click **Save**.
3. Glyph Browser automatically switches links to single-host paths (`/id`, `/download?app=music`, `/web/`, `/errors`) so self-hosted setups work without extra subdomains.
