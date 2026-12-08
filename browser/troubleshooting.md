---
description: Fix page load, music handoff, bookmark sync, and Glyph ID pairing issues in Glyph Browser using GX-BRW-* error codes.
---

# Troubleshooting and error codes

Whenever an action fails in Glyph Browser (loading a page, handing off music, syncing bookmarks, or signing in with Glyph ID), the interface shows a clickable monospace error code pill (for example `gx-brw-003`) next to a pink **Help** link:

* Click the **code pill** to copy the uppercase error code (for example `GX-BRW-003`).
* Click **Help** to open its live explanation at **[errors.glyph.my](https://errors.glyph.my/area/brw)**.

## Browser error codes (`GX-BRW-*`)

### `GX-BRW-001` Page failed to load

* **What happened:** The native webview could not load the requested page because the host was unreachable, TLS failed, or the request timed out.
* **What to do:** Check your internet connection and the address spelling, then click **Reload** (`Ctrl R`). If the site uses a local HTTP server, verify it is running on the expected port.

### `GX-BRW-002` Invalid or blocked address

* **What happened:** The entered address uses an unsupported or blocked scheme (such as `javascript:`, `file:`, or a malformed URL).
* **What to do:** Enter a valid `https://` or `http://` address, a supported `glyph://` internal page (`glyph://settings`), or plain search terms.

### `GX-BRW-003` Glyph Music handoff failed

* **What happened:** Glyph Browser could not reach Glyph Music over loopback `127.0.0.1:47613` and the `glyph://open` fallback did not answer in time.
* **What to do:** Make sure Glyph Music is installed and open on your computer (or phone on Android). Check **`glyph://settings/music`** to confirm local status, then click **Play in Glyph** again.

### `GX-BRW-004` Glyph ID server unreachable or bridge rejected

* **What happened:** The configured Glyph server could not be reached or rejected the request through the native `glyph_api` bridge.
* **What to do:** Verify your internet connection and check **Glyph server** under **`glyph://settings/id`**. If you self-host, confirm your server's `/v1/health` endpoint responds over HTTPS.

### `GX-BRW-005` Bookmark sync failed

* **What happened:** Pushing or pulling `browser_bookmark` sync items failed due to a network error, expired session, or full account storage.
* **What to do:** Confirm you are signed in under **`glyph://settings/id`**, check your storage meter at **[id.glyph.my](https://id.glyph.my)**, and retry sync. Local bookmarks are never lost when sync fails.

### `GX-BRW-006` Pairing code expired or rejected

* **What happened:** The 8-character pairing code timed out (codes expire after 10 minutes), was mistyped, or your account has reached its device limit.
* **What to do:** Click **Show pairing code** again for a fresh code, double-check the characters, or remove an unused device at **[id.glyph.my](https://id.glyph.my)** if your account is at its device limit.

## Related account and server codes

Glyph Browser also surfaces server error codes directly when talking to your Glyph server:

* **`GX-AUTH-001` / `GX-AUTH-002`:** Session signed out or expired; sign in again under `glyph://settings/id`.
* **`GX-AUTH-010`:** Device limit reached; remove an old device at [id.glyph.my](https://id.glyph.my).
* **`GX-SYNC-002`:** Account storage full; free space in Glyph Music or check storage at [id.glyph.my](https://id.glyph.my).
* **`GX-NET-001` / `GX-NET-002`:** Offline or Glyph server unreachable.

Full machine-readable directory: **[errors.glyph.my/area/brw](https://errors.glyph.my/area/brw)** and [Error codes](../help/error-codes.md#brw-glyph-browser).
