---
description: Run accounts and sync on your own server, with your own domain.
---

# Accounts on your server

Accounts and sync currently need a [Cloudflare server](cloudflare.md) with a D1
database. A native server reports `accounts: false` and the app hides the
account page.

## Turn them on

Accounts switch on when the Worker has the `GLYPH_DB` database binding and
`PUBLIC_ORIGIN` set. `glyph setup cloudflare` does both. Check with:

```bash
curl https://api.example.com/v1/health   # "accounts": true
```

## Domain and passkeys

| Setting | Example | Meaning |
| --- | --- | --- |
| `PUBLIC_ORIGIN` | `https://api.example.com` | where the sign-in page is served |
| `ACCOUNT_RP_ID` | `example.com` | the domain passkeys belong to |
| `ACCOUNT_EXTRA_ORIGINS` | `https://id.glyph.my,https://music.glyph.my,https://glyph.my` | extra WebAuthn origins for product subdomains and mobile apps (see [Subdomains and routing](subdomains.md)) |

Use a subdomain for the API so the bare domain stays free for a website. Set
`ACCOUNT_RP_ID` to the bare domain: passkeys then work on every subdomain.

{% hint style="warning" %}
A passkey only works for the domain it was created on. **Changing
`ACCOUNT_RP_ID` later invalidates every passkey.** Users still get in with their
password, a pairing code or the recovery code, then add a new passkey. Pick the
final domain before real users sign up.
{% endhint %}

## Admin access

The admin API is off until you set a password hash:

```bash
glyph hash-password                       # prints a hash; the password is stored nowhere
glyph cloudflare secret ADMIN_PASSWORD_HASH
glyph remote login https://api.example.com
glyph remote status
```

Admin logins are locked for 15 minutes after five wrong passwords and only work
over HTTPS. The admin login checks Argon2id on the Worker; if the free plan's
CPU limit stops it, it needs the Workers Paid plan.

## Device limit

The limit is a server setting; the app only shows it.

| Command | Effect |
| --- | --- |
| `glyph remote accounts default-limit` | show the default (5) |
| `glyph remote accounts default-limit 5` | default for every account, 1–100 |
| `glyph remote accounts limit alice 10` | own limit for `@alice` |
| `glyph remote accounts limit alice default` | back to the default |
| `glyph remote accounts show alice` | limit in force and devices |

Changes apply at once. Lowering a limit keeps existing devices signed in; new
ones must wait until the account is below it. At the limit the sign-in page lets
the user remove a device first.

## Admins in the app

`glyph remote accounts admin alice` lets `@alice` open the **Server** dashboard
in the app sidebar while signed in. The dashboard shows all accounts with their
storage, how much space the server uses, charts over time and the Jam rooms
running right now (listeners, queue length, how long they run). Admins can
change limits, sign out one device or all of them, see each device's Glyph
version, ban people, remove a profile picture or banner, and see and lift
**API blocks** (abuse blocks, rate limits, YouTube daily limits and login
lockouts, with the time left). Keys, updates, logs and handing out the role
stay with you (the admin password). An admin cannot touch another admin's account.
`--off` takes the role away; banning the account does too.

## Badges

Profiles show badges next to the name. The admin gives **team**, **plugin** and
**supporter**; the server gives **early** to accounts made before 1 July 2027.

```bash
glyph remote accounts badges alice team supporter   # set exactly these
glyph remote accounts badges alice                  # remove all badges
```

## Only signed-in users

```bash
glyph remote limits --require-account true
```

Every `/v1/*` route then needs a valid account token; guests get HTTP 401
`account_required`. Sign-in, health and public share pages stay reachable.

## How sign-in works

* **Handle**: `@name`, 3–20 characters `a-z 0-9 _`, unique, changeable once per
  30 days. A released handle stays blocked for 30 days.
* **Password**: the device computes `Argon2id(password, salt)`; the server only
  stores the salt and a hash of that key. The password never reaches the server.
* **Passkeys**: WebAuthn ES256/RS256 with user verification; only the public key
  is stored.
* **Pairing code**: a new device shows a code, a signed-in device approves it.
* **Recovery code**: shown once at sign-up, stored as a hash.
* **Tokens**: per device an access token (1 hour) and a refresh token (90 days,
  rotated on every use). Only hashes are stored.
* **Sync**: last writer wins per item; deletions are kept for 180 days.
* **Encryption**: the apps encrypt synced items before they send them
  (`sealed`, `sealed_playlist`); your server stores what it cannot read. The
  data key reaches new devices through the account password, a pairing code or
  another device of the user. While an account has no password the key is
  stored on your server, readable, so users cannot lose their library; the app
  tells them. Playlists shown on a profile stay readable. Nothing to configure.
* **Sign-in page**: on a server other than the official one, the apps sign in
  in the app (password or pairing code). Your `/account/login/...` page opens
  only after a warning, because a modified server could read passwords there.

{% hint style="info" %}
Users see under **Settings › Server › Transparency** what your server can read,
worked out by the app from what it sends. Searches, playback and other requests
are always visible to the server, because it needs them to answer.
{% endhint %}

## Backups

```bash
npx wrangler d1 export glyph --remote --output backup.sql
```

If other people use your server, you hold their personal data. Depending on
your country you may need a privacy notice and an imprint. See
[Privacy](../privacy.md) for what is stored.

## Related error codes

* [`gx-auth-010`](../help/error-codes.md#gx-auth-010) — Device limit reached
* [`gx-auth-017`](../help/error-codes.md#gx-auth-017) / [`gx-auth-018`](../help/error-codes.md#gx-auth-018) — Account required or server not accepting new accounts
* [`gx-sync-002`](../help/error-codes.md#gx-sync-002) / [`gx-sync-010`](../help/error-codes.md#gx-sync-010) — Account storage full or account backend unavailable
* [`gx-srv-020`](../help/error-codes.md#gx-srv-020) — Setting controlled by server operator

See [Error codes — Sign-in & Devices](../help/error-codes.md#auth-sign-in-devices) and [Account & Sync](../help/error-codes.md#sync-account-sync).
