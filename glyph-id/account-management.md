---
description: Manage your @handle, signed-in devices, connected apps, AI assistants (MCP), passkeys, recovery codes, and account deletion at id.glyph.my.
---

# Account management (`id.glyph.my`)

**[id.glyph.my](https://id.glyph.my)** is the self-contained account hub for Glyph ID. Every action runs directly on `id.glyph.my` using same-origin `/v1/*` requests and shows clickable `gx-...` error code pills linking to [errors.glyph.my](https://errors.glyph.my) if anything fails.

## Signing in

1. **Show a pairing code:** generates an 8-character code (`XXXX-XXXX`). Approve it in Glyph Music (**Settings › Account**), Glyph Browser (`glyph://settings/id`), or another signed-in `id.glyph.my` browser.
2. **Password or passkey:** opens `/account/login/<id>` on the same origin (`id.glyph.my`) so passkeys work directly under `ACCOUNT_RP_ID = "glyph.my"`. Once approved, `id.glyph.my` completes sign-in automatically.

## Overview and handle rename

* Displays your avatar, `@handle`, join date, active device count, and a link to your public profile.
* Click **Change handle** to rename your `@handle` inline with live availability checking (`GET /v1/account/handle/<handle>`).
* Handles can be changed once every **30 days**, and released handles are held for **30 days** before anyone else can claim them.

## Storage and sync

* **Storage:** shows combined account usage (`used_bytes` of `limit_bytes`) across synced music library data, browser bookmarks, profile images, and synced plugin files.
* **Sync & privacy:** summarizes active end-to-end encryption across Glyph Music, Glyph Browser, and Glyph Web.

## Delete synced data and keep your account

The **Apps & data** page on [id.glyph.my](https://id.glyph.my) shows the Glyph
apps on your Glyph ID.

* **Delete data** next to Glyph Music removes your synced library, playlists,
  likes, settings, pictures and plugins on every device. Your Glyph ID stays.
* **Delete all data** removes everything your Glyph apps synced and also keeps
  the Glyph ID.

Type your `@handle` to confirm. To remove the account itself, see
[Security and account deletion](#security-and-account-deletion).

## Signed-in devices

* Lists every device signed in to your Glyph ID with its app type (**Music**, **Browser**, **Glyph ID**), platform, last seen time and approximate region. The device limit counts per app: Music and Browser each show `X of Y`; the Glyph ID page has no limit.
* **Rename:** rename any device inline (`PATCH /v1/devices/<id>`).
* **Remove:** remove individual devices with two-step inline confirmation (`DELETE /v1/devices/<id>`).
* **Add a device:** enter an 8-character pairing code from another Glyph app or browser and click **Approve** (`POST /v1/account/login/approve`).
* **Sign out all devices:** revokes every device session on the account (`POST /v1/devices/all/signout`).

## Connected apps and AI assistants (MCP)

* **AI assistant access (MCP):** toggle server-relayed MCP access on or off (`GET` / `PUT /v1/mcp/access`).
* **Manual MCP token:** create a labeled personal bearer token (`POST /v1/mcp/token`) for MCP clients that do not use OAuth, with a one-click copy box and endpoint URL.
* **Active sessions:** lists every connected OAuth app and manual token with its granted scopes, site, and last used time. Rename any session inline (`PATCH /v1/mcp/sessions/<id>`) or revoke it immediately (`DELETE /v1/account/services/<id>`).

## Security and account deletion

* **Passkeys & password:** click **Manage sign-in** to create a one-time link (`POST /v1/account/passkey/link`) and open `/account/login/<id>` on the same origin to register a passkey or set/change your password.
* **Recovery code:** generate a fresh one-time recovery code right on `id.glyph.my` (`POST /v1/account/recovery_code`). The new code replaces any previous recovery code and is shown once in a copyable monospace box.
* **This browser:** signs out and removes the current browser from your device list (`POST /v1/devices/self/signout`).
* **Delete account** permanently removes your Glyph ID after you confirm your `@handle`. This affects both Glyph Music and Glyph Browser.

Deletion removes your synced library, bookmarks, uploads, profile, shares
and connected sessions. It also removes all incoming and outgoing follows,
artist follows and your contributions to community charts. Your handle
stays reserved for 30 days. Local libraries remain on your devices.
See [Export and delete](../privacy.md#export-and-delete) for details.
