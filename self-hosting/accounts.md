---
description: Enable accounts and sync, find users, manage devices and admins, and preview or permanently delete an account on your own server.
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

`glyph setup cloudflare` asks for the server owner's admin password.
For a manually configured Worker, run these commands from its project
directory and paste the hash into Wrangler when prompted.

```bash
glyph hash-password
npx wrangler secret put ADMIN_PASSWORD_HASH
```

Sign in to your server and check the selected address.

```bash
glyph login https://api.example.com
glyph servers
glyph status --quick
```

Admin logins are locked for 15 minutes after five wrong passwords and only work
over HTTPS. The admin login checks Argon2id on the Worker; if the free plan's
CPU limit stops it, it needs the Workers Paid plan.

## Find an account

```bash
glyph accounts list -q ali --all
glyph accounts show alice --json
```

`-q` matches part of a handle. Use `--all` to fetch every matching page.
For a single account, use the exact handle with or without `@`. The detail
view shows storage use, registered devices, follower and following counts,
badges and whether the account can use the companion. Older servers can
omit the two follow counts. See [paging and short forms](cli.md#short-and-long-forms).

## Device limit

The limit is a server setting; the app only shows it.

| Command | Effect |
| --- | --- |
| `glyph accounts default-limit` | show the default (5) |
| `glyph accounts default-limit 5` | set the default for accounts without an override (1 to 100) |
| `glyph accounts limit alice 10` | own limit for `@alice` |
| `glyph accounts limit alice default` | back to the default |
| `glyph accounts show alice` | limit in force and devices |
| `glyph accounts revoke alice <device-id>` | sign out one device using its ID from `show` |
| `glyph accounts revoke alice` | sign out all devices and keep the account |

Changes apply at once. Lowering a limit keeps existing devices signed in; new
ones must wait until the account is below it. At the limit the sign-in page lets
the user remove a device first.

## Admins in the app

`glyph accounts admin alice` lets `@alice` open the **Server** dashboard
in the app sidebar while signed in. It has six pages:

| Page | What you can do there |
| --- | --- |
| Overview | see what needs attention (YouTube helper not answering, database or account limit almost full, people locked out, paused sources), the server version and the state of every source, accounts, active people, devices, used space, charts over time, how many people were online again a day, a week or a month after joining (also by month of joining), and how many Jam rooms are running and for how long (no code, people or songs). A tile estimates how many devices used the server signed out in the last 24 hours. The share button on a chart saves, copies or shares it as a picture; storage per person then shows numbers instead of names |
| People | search a handle, sort or filter the list, for example by people active today, inactive for 3 or more days, active only on day one, admins or banned. Open a person to change their device limit and badges, to switch YouTube through the companion off for that account only, to lift the automatic limits for a while, or to ban the account or one device |
| Protection | see and lift automatic limits (abuse blocks, rate limits, YouTube daily limits), see admin login lockouts, ban an address or range, lift bans, and give or end [exceptions](cli.md#grace-no-automatic-limits-for-testers-and-agents) |
| Badges | add and edit [badges](#badges) |
| Settings | change the [live limits](limits.md), the default device limit, the companion and AI assistant access, and clear the cache |
| App versions | pick the versions the **Stable** and **Latest** update channels offer, and the oldest version allowed |

Admins can also
sign out one device or all of them, see each device's Glyph
version, and remove a profile picture or banner. A ban can end on its own, carry
a note for admins, and leave out addresses or devices; the dashboard shows what
it covers before you confirm. Keys, updates, logs and handing out the role
stay with you (the admin password); the dashboard shows those
commands ready to copy. An admin cannot touch another admin's account.
`--off` takes the role away; banning the account does too.

## Delete an account

Only the server owner can delete another person's account. For your own
Glyph ID, see [account management](../glyph-id/account-management.md#security-and-account-deletion).

**Preview first.** Specify the server explicitly and check the handle, ID,
storage, devices and follow counts.

```bash
glyph accounts delete alice --dry-run --server https://api.example.com
```

**Deletion is permanent.** It removes the account, admin access, sign-ins,
connected app sessions, synced data, uploads, profile, shares, playlist
memberships and invitations. It removes follow connections in both directions,
artist follows, blocks between accounts, community likes and plays. Other
people's accounts remain intact. The handle stays reserved for 30 days.
Local libraries on devices and bans set by the server operator stay in place.

To proceed, run the command again without `--dry-run`. Check the details
shown for this run, then type `@alice` to confirm or press Enter to cancel.

```bash
glyph accounts delete alice --server https://api.example.com
```

For scripts, `--dry-run --json` returns `dry_run: true`, `deleted: false`,
the server address and account details. A dry run always stops before
deletion, even with `--yes`. Without a terminal or with `--json`, actual
deletion requires `--yes`.

The CLI checks the ID it reads during the current command. A separate
preview does not lock the account. To enforce an ID approved earlier, pass
that ID as `expected_id` to the [admin API](api.md#confirm-the-account-id).

## Badges

Profiles show badges next to the name. The server keeps the list of badges, so
a new badge shows in Glyph without an app update. Built in are **team**,
**plugin**, **supporter**, **bugcatcher** (given by an admin) and **early**
(accounts made before 16 December 2026).

In the app, open the server dashboard, then **Badges**. There you can:

- add a badge with an id (`a-z`, `0-9`, `-`) and a name per language,
- upload its picture (shown next to the name),
- upload an avatar frame (drawn over the profile picture),
- delete a badge you made (built-in ones stay).

Give a badge to someone on their page in the dashboard, or with the CLI:

```bash
glyph accounts badges alice team supporter   # set exactly these
glyph accounts badges alice                  # remove all assigned badges
```

Older Glyph versions still show the built-in badges and skip the others.
Badge pictures need blob storage (R2 on Cloudflare).

## Only signed-in users

```bash
glyph limits --require-account true
```

Every `/v1/*` route then needs a valid account token; guests get HTTP 401
`account_required`. Sign-in, health and public share pages stay reachable.

Even without this switch, music downloads and YouTube streamed through the
server [need an account](limits.md#what-always-needs-an-account).

## How sign-in works

* **Handle**: `@name`, 3 to 20 characters `a-z 0-9 _`, unique, changeable once per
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

* [`gx-auth-010`](../help/error-codes.md#gx-auth-010): Device limit reached
* [`gx-auth-017`](../help/error-codes.md#gx-auth-017) / [`gx-auth-018`](../help/error-codes.md#gx-auth-018): Account required or server not accepting new accounts
* [`gx-sync-002`](../help/error-codes.md#gx-sync-002) / [`gx-sync-010`](../help/error-codes.md#gx-sync-010): Account storage full or account backend unavailable
* [`gx-srv-020`](../help/error-codes.md#gx-srv-020): Setting controlled by server operator

See [Error codes: Sign-in & Devices](../help/error-codes.md#auth-sign-in-devices) and [Account & Sync](../help/error-codes.md#sync-account-sync).
