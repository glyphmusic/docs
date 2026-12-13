---
description: Give a Cloudflare server YouTube by running a small helper at home.
---

# YouTube companion

A Cloudflare Worker cannot start programs, so it cannot run yt-dlp or r-dlp. The
companion runs them on a machine you own and the Worker reaches it through a
Cloudflare Tunnel:

```
app -> Worker -> Cloudflare Tunnel -> companion -> YouTube
```

{% hint style="info" %}
A machine at home works best: YouTube blocks data-centre IPs far more often than
home connections. No port has to be opened; the tunnel connects out.
{% endhint %}

You only need the companion with a [Cloudflare server](cloudflare.md). A
[native server](native.md) resolves YouTube itself.

## What it contains

| File | Purpose |
| --- | --- |
| `Dockerfile` | glyph-server with r-dlp, yt-dlp, FFmpeg and Deno; yt-dlp updates itself on start |
| `docker-compose.yml` | the companion, `cloudflared` and Watchtower for automatic image updates |

## Setup

1. **Tunnel.** In the Cloudflare dashboard open *Networking > Tunnels > Create a
   tunnel* (cloudflared) and copy its token. Under *Routes* add a published
   application, for example `ytdlp.example.com`, with service
   `http://companion:8787`.
2. **Tokens.** Create two different random secrets of at least 32 characters,
   one for search and audio, one for status and updates:
   ```bash
   openssl rand -hex 32   # YTDLP_SERVICE_TOKEN
   openssl rand -hex 32   # COMPANION_ADMIN_TOKEN
   ```
3. **Start the companion** on a machine with Docker:
   ```bash
   git clone https://github.com/glyphmusic/companion.git
   cd companion
   cp .env.example .env   # set YTDLP_SERVICE_TOKEN, COMPANION_ADMIN_TOKEN and TUNNEL_TOKEN
   docker compose up -d
   ```
4. **Connect the Worker:**
   ```bash
   glyph cloudflare set YTDLP_SERVICE_URL https://ytdlp.example.com
   glyph cloudflare secret YTDLP_SERVICE_TOKEN     # the same secret as in .env
   glyph cloudflare secret COMPANION_ADMIN_TOKEN   # the same secret as in .env
   glyph deploy
   ```
5. **Check:** `https://ytdlp.example.com/v1/health` answers, and a YouTube search
   in the app returns YouTube results.

## How the Worker talks to it

* The Worker signs every request with `YTDLP_SERVICE_TOKEN` instead of sending
  it: an HMAC over the method, the path, a timestamp and the body. The
  companion refuses changed requests, requests older than one minute and a
  signature it has already seen, so a recorded request is useless.
* Checking the remote tools and installing updates requires a second secret,
  `COMPANION_ADMIN_TOKEN`, on both the Worker and companion.
* Older Workers send the plain token. The companion still accepts that until
  you set `GLYPH_COMPANION_SIGNED_ONLY=1` in `.env`; do that once your Worker
  is up to date (update the companion first, then the Worker).
* Optional: put the tunnel's hostname behind
  [Cloudflare Access](https://developers.cloudflare.com/cloudflare-one/identity/service-tokens/)
  with a service token, and give the Worker its two values:
  `glyph cloudflare secret COMPANION_ACCESS_CLIENT_ID` and
  `glyph cloudflare secret COMPANION_ACCESS_CLIENT_SECRET`. Then nothing but
  the Worker even reaches the companion.
* r-dlp updates at startup are installed only with a valid signature by the
  Glyph release key (see [Signed releases](../help/install-and-updates.md#signed-releases)).

## How it behaves

* Three [r-dlp](../components/r-dlp.md) workers are started in advance and resolve
  different songs at the same time. yt-dlp handles search, metadata and anything
  r-dlp cannot resolve.
* Resolved URLs are cached in memory; audio is streamed, not stored.
* The Worker can keep audio in R2, so cached songs play even while the companion
  is off.
* The tunnel runs over HTTP/2 instead of QUIC (since companion 0.5.1). Home
  routers and Docker Desktop drop idle UDP, and QUIC then hung for seconds.
* If the machine is off, only YouTube is missing. Every other source keeps working.

## Switch it off and on

After [signing in to the Worker](cli.md#connect-to-a-server), use
`glyph companion status --server https://glyph.example.com` to see whether
the Worker uses its companion. To check the running version, readiness and
installed tools, run `glyph check companion --server https://glyph.example.com`.

To pause YouTube for everyone on the Worker and then enable it again, run
these commands separately.

```bash
glyph companion off --server https://glyph.example.com
glyph companion on --server https://glyph.example.com
```

Or directly on the companion machine. While off, it answers every request with
403 and the app shows no YouTube results. The switch survives restarts.

```bash
docker compose exec companion glyph-server companion status
docker compose exec companion glyph-server companion off
docker compose exec companion glyph-server companion on
```

## r-dlp updates

On every start, and then once an hour, the companion fetches the latest stable
r-dlp release, checks its SHA-256 and version and installs it in the cache
volume. It also updates `cloudflared` (since companion 0.5.1). Offline starts use the
cached or bundled copy. To pick up a new release:

```bash
docker compose restart companion
```

| Variable | Effect |
| --- | --- |
| `GLYPH_RDLP_VERSION=0.1.1` | pin a version |
| `GLYPH_RDLP_AUTO_UPDATE=0` | keep the local copy, do not check GitHub |
| `GLYPH_RDLP_PATH` | use this binary instead; empty falls back to yt-dlp only |

## Updates

Watchtower pulls new images automatically. By hand:

```bash
docker compose pull && docker compose up -d
```

## Related error codes

Companion logs and `/internal/*` JSON errors carry `GX-CMP-NNN` codes (and `r-dlp` errors carry `GX-RDLP-NNN`):

* [`gx-cmp-001`](../help/error-codes.md#gx-cmp-001) / [`gx-cmp-002`](../help/error-codes.md#gx-cmp-002): `r-dlp` auto-update failed (using verified cache or bundled fallback)
* [`gx-cmp-003`](../help/error-codes.md#gx-cmp-003): `r-dlp` SHA-256 or minisign signature verification failed
* [`gx-cmp-004`](../help/error-codes.md#gx-cmp-004): Missing or mismatched `YTDLP_SERVICE_TOKEN` on `/internal/*`
* [`gx-cmp-005`](../help/error-codes.md#gx-cmp-005) / [`gx-cmp-007`](../help/error-codes.md#gx-cmp-007): Audio/video resolve failed or worker timed out

See [Error codes: Companion](../help/error-codes.md#cmp-companion) and [errors.glyph.my/area/cmp](https://errors.glyph.my/area/cmp).
