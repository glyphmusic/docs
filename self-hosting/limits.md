---
description: Rate limits, abuse protection, storage ceilings and private servers.
---

# Limits and protection

The server treats every app as untrusted. All limits below are enforced on the
server.

## Rate limits

After [signing in](cli.md#connect-to-a-server), check the selected server
and preview the proposed limits. The JSON report lists the old and new
values under `changes`. An empty object means the limits already match.

```bash
glyph servers
glyph limits
glyph limits --rate 120 --import-pages 3 --dry-run --json
```

To apply those limits, run `glyph limits --rate 120 --import-pages 3`.

| Who | Budget |
| --- | --- |
| guest | `rate_limit_per_min` (default 60) per IP and per installation |
| signed-in device | 4× that, per account and device |
| everyone | a shared ceiling of 8× per IP |
| sync (signed in) | a separate budget: 40× per account and device, 80× per IP |
| audio, seeks, covers | separate budgets, 20× |
| new playlist imports | 20 per minute and IP signed in, 8 for guests; over that a soft 429 `rate_limited`, never a ban |

Twelve rejected requests within 15 minutes ban that IP, account or device for 15
minutes. Answers are HTTP 429 with `Retry-After`. Guests behind one router share
an IP budget.

Testing with scripts or AI agents? `glyph grace me --for 2h` lifts these limits
for your address for a while, see
[grace](cli.md#grace-no-automatic-limits-for-testers-and-agents).

On a native server limits live in memory and reset on restart. On Cloudflare
they are stored in D1 and shared across locations; changes reach every location
within 30 seconds.

## Busy servers

Metadata requests use eight working slots and up to 64 waiting requests, with a
15-second timeout. Under load three signed-in requests are let in for every guest
request.

## Account limits

| What | Limit |
| --- | --- |
| sign-ups | 5 per hour and IP |
| sign-in starts | 10 per 10 minutes and IP |
| password sign-ins | 20 per 10 minutes and IP, 10 per hour and handle |
| recovery-code sign-ins | 5 per 10 minutes and IP, 5 per hour and handle |
| handle checks | 30 per minute and IP |
| token refresh | 30 per minute and IP |
| sync push | 500 items and 2 MB per request, 1 MB per item |
| playlist covers | 512 KB, JPEG/PNG/WebP |
| profile picture / banner | re-encoded as WebP, max 512 px / 1500×500 |

## Storage ceilings (Cloudflare)

```bash
glyph limits --d1-max-mb 500 --r2-max-gb 10
glyph limits --audio-days 15
```

* **R2** holds cached audio, covers and user images. When full, expired and then
  rarely played audio and covers go first. User images are never deleted for
  space; if only they remain, new writes are refused.
* **D1** keeps 10 % (at most 50 MB) in reserve. Cleanup removes expired counters
  and pending sign-ins, never accounts or libraries.
* An hourly inventory and a per-minute maintenance job keep the numbers right.
  Deploying activates them.

Cloudflare's own plan limits apply on top: 100,000 requests a day, D1 5 GB, R2
10 GB on the free plans.

Once a day the Worker checks whether it runs on the Free or the Workers Paid
plan. The check starts after you have saved a live limit once; until then it
works as on Free. On Paid it does more per request, for example it indexes more albums on
artist pages and cleans up the cache faster. To set it yourself:

```bash
glyph limits --cloudflare-plan paid   # or free, or auto
```

## Switches

| Command | Effect |
| --- | --- |
| `glyph companion off --server <url>` | stop YouTube at once; every other source keeps working |
| `glyph mcp off` | no AI assistant access through this server |
| `glyph limits --require-account true` | only signed-in apps |
| `glyph limits --youtube-per-day 200` | at most 200 YouTube songs per account and day |

## What always needs an account

Since server 0.19.0, music downloads and YouTube audio or video streamed
through the server need a signed-in account. There is no switch for it. Guests
still search, use the other sources and hear YouTube in its official player. A
[native server](native.md) has no accounts, so it streams no YouTube and apps
connected to it cannot download songs.

## Bans

Operator bans last until lifted (or `--days`), unlike the automatic 15-minute
ones above:

```bash
glyph ban account somehandle        # account, its addresses and hardware
glyph ban ip 203.0.113.0/24
glyph ban device somehandle d_1a2b  # one device, survives reinstalling
glyph ban list
glyph unban somehandle
```

Banned clients get HTTP 403 `banned` on every request. Addresses of accounts
are kept only as salted hashes; see the [CLI reference](cli.md#bans) for the
details.

## Private server

Require a shared access token from every app, independent of accounts:

```bash
glyph access              # native: asks for a 32 to 256 character token twice, applies within seconds
glyph access --disable
glyph cloudflare secret GLYPH_SERVER_BEARER   # Cloudflare
```

Only a hash is stored. `/v1/health` stays public and reports
`server_auth_required: true`; the app then asks for the token once and keeps it
in the system keychain. It never grants admin access or access to another
user's account. Use HTTPS except on loopback.

## Related error codes

* [`gx-srv-005`](../help/error-codes.md#gx-srv-005) / [`gx-srv-006`](../help/error-codes.md#gx-srv-006): Rate limit exceeded or temporary abuse block
* [`gx-srv-007`](../help/error-codes.md#gx-srv-007): Daily YouTube song limit reached
* [`gx-srv-008`](../help/error-codes.md#gx-srv-008): Server queue full or timed out
* [`gx-auth-019`](../help/error-codes.md#gx-auth-019) / [`gx-auth-021`](../help/error-codes.md#gx-auth-021): Device/account banned or server access token required
* [`gx-upd-002`](../help/error-codes.md#gx-upd-002): App version below `min_app_version` (HTTP 426)

See [Error codes: Server](../help/error-codes.md#srv-server) and [errors.glyph.my/area/srv](https://errors.glyph.my/area/srv).
