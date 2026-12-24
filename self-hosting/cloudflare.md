---
description: Deploy the Glyph server as a free Cloudflare Worker with accounts, sync and your own domain.
---

# Cloudflare

You need a Cloudflare account and Node.js 22 or newer. No Rust and no checkout.

```bash
npm install --global glyph-server
glyph setup cloudflare
```

The setup uses **your** account: it creates a Worker, a D1 database, a KV
namespace and optionally R2 buckets (`GLYPH_CACHE` for cached covers and audio,
`GLYPH_USERS` for user avatars, banners and playlist covers; a single legacy
`GLYPH_COVERS` binding still works as fallback), applies the database
migrations, asks for an admin password (hashed on your computer) and deploys.
The Worker also serves the [web player](../using-glyph/web-player.md) at
`/web`. Your project is `glyph-cloudflare/wrangler.json`.

## Change options

Inspect or preview a change to the generated project before applying it.
These commands leave the file and the running Worker unchanged.

```bash
glyph config get RATE_LIMIT_PER_MIN --worker-config glyph-cloudflare/wrangler.json --json
glyph cloudflare set RATE_LIMIT_PER_MIN 120 --dry-run --json
glyph deploy --dry-run
```

To edit the project, use the commands below. If you have multiple projects,
add `--config <path-to-wrangler.json>` to `glyph cloudflare` and `glyph deploy`.

```bash
glyph cloudflare list
glyph cloudflare set RATE_LIMIT_PER_MIN 120
glyph cloudflare set REQUIRE_ACCOUNT true
glyph cloudflare domain glyph.example.com
glyph cloudflare secret LASTFM_API_KEY
glyph deploy
```

* `set` / `unset` change values in `wrangler.json`; `glyph deploy` applies them.
* `secret` stores a key in Cloudflare without echo; it applies at once.
* `domain` serves the Worker on your own domain (its zone must be on your
  account) and sets `PUBLIC_ORIGIN`. For multi-subdomain layouts (`music.*`,
  `browser.*`, `id.*`, `docs.*`, `errors.*`), see [Subdomains and routing](subdomains.md).

{% hint style="warning" %}
Passkeys are bound to `PUBLIC_ORIGIN`. Pick your final domain before people
sign up; password sign-in keeps working after a change.
{% endhint %}

| Value | Meaning |
| --- | --- |
| `RATE_LIMIT_PER_MIN` | anonymous requests per minute and IP (60) |
| `YOUTUBE_DAILY_BUDGET_UNITS` | YouTube Data API units per day (9000) |
| `REQUIRE_ACCOUNT` | only signed-in apps may use the API |
| `ACCOUNT_MAX_MB` | space per account in MB: synced data and pictures (1 to 10000, default 50) |
| `MAX_ACCOUNTS` | maximum total accounts allowed on this server (`0` = no limit) |
| `MIN_APP_VERSION` | oldest app version still accepted (older apps receive `426 app_outdated` and show *Update Glyph*) |
| `PUBLIC_ORIGIN` | the HTTPS origin of your server |
| `SHARE_ORIGIN` | origin of short `/p/` playlist links |
| `SERVICE_DOMAIN` | service domain for links, docs, error directory and product hosts (default `glyph.my`) |
| `YTDLP_SERVICE_URL` | your companion, for YouTube |

Secrets: `YOUTUBE_API_KEY`, `JAMENDO_CLIENT_ID`, `SOUNDCLOUD_CLIENT_ID`,
`SOUNDCLOUD_CLIENT_SECRET`, `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`,
`LASTFM_API_KEY`, `YTDLP_SERVICE_TOKEN`, `COMPANION_ADMIN_TOKEN`,
`COMPANION_ACCESS_CLIENT_ID`, `COMPANION_ACCESS_CLIENT_SECRET`,
`GLYPH_SERVER_BEARER`.

## Live settings

Sign in with the admin password to change a live limit without deploying.
Preview the difference first.

```bash
glyph login https://glyph.example.com
glyph status --quick
glyph config set rate_limit_per_min 120 --server https://glyph.example.com --dry-run --json
glyph config set rate_limit_per_min 120 --server https://glyph.example.com
```

Live limits stored in D1 override the corresponding Worker variables.
See [limits and protection](limits.md) and [account management](accounts.md#find-an-account)
for more commands.

## YouTube

Workers cannot run yt-dlp. Run the [companion](companion.md)
in Docker on any machine. Signed-in listeners get YouTube audio and downloads
through it; guests hear YouTube in its official player. Then:

```bash
glyph cloudflare set YTDLP_SERVICE_URL https://companion.example.com
glyph cloudflare secret YTDLP_SERVICE_TOKEN
glyph deploy
```

## Updates

```bash
glyph update cli
glyph update server --worker-config glyph-cloudflare/wrangler.json
```

Every deploy first applies the new database migrations (`wrangler d1 migrations
apply GLYPH_DB --remote`), so a new server version with new tables needs no
extra step.

## Related error codes

Common codes on Cloudflare deployments:

* [`gx-net-007`](../help/error-codes.md#gx-net-007): Worker daily edge quota exceeded (app falls back locally)
* [`gx-srv-013`](../help/error-codes.md#gx-srv-013): D1/R2 account storage error
* [`gx-srv-018`](../help/error-codes.md#gx-srv-018): WebSocket upgrade required for live Jam / Connect
* [`gx-cmp-006`](../help/error-codes.md#gx-cmp-006): Companion import or YouTube helper unreachable

See [Error codes: Server](../help/error-codes.md#srv-server) and [errors.glyph.my/area/srv](https://errors.glyph.my/area/srv).
