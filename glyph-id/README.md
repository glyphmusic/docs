---
description: One private, optional account for Glyph Music, Glyph Browser, Glyph Web, and apps that support Sign in with Glyph.
---

# Glyph ID

**Glyph ID** is one private, optional account shared across **Glyph Music**, **Glyph Browser**, **Glyph Web**, and third-party apps or AI assistants that use **Sign in with Glyph** (OAuth 2.1).

Manage everything at **[id.glyph.my](https://id.glyph.my)** (or `/id` on a self-hosted Glyph server).

## Privacy by design

* **No email, no phone number, no ads:** you pick a `@handle` (3 to 20 characters, `a-z`, `0-9`, `_`) and sign in with a passkey, a client-derived password, or a device pairing code.
* **Client-side password hashing:** your device derives the key with Argon2id; the server only ever stores the salt and a hash of that key.
* **End-to-end encrypted sync:** your music library, playlists, settings, and Glyph Browser bookmarks are encrypted before leaving your device. Browsing history never syncs.
* **Per-device sessions:** each app or browser holds its own revocable access and refresh tokens.

## What is in this section

* [Account management (`id.glyph.my`)](account-management.md): signing in, changing your `@handle`, managing devices and pairing codes, toggling AI assistant (MCP) access, passkeys, recovery codes, and deleting your account.
* [Sign in with Glyph (OAuth 2.1)](oauth.md): discovery endpoints, Dynamic Client Registration, PKCE flow, `id.glyph.my/#oauth=<id>` approval, scopes, pairwise `sub` IDs, and revocation.
* [Accounts, sync and stats (Glyph Music)](../using-glyph/accounts.md): profiles, listening stats, and library merge behavior inside Glyph Music.
* [Glyph Browser bookmark sync](../browser/glyph-id-and-sync.md): signing in and syncing bookmarks in `glyph://settings/id`.
