---
description: Run the Glyph server as one binary on Windows, macOS, Linux or a VPS, with automatic HTTPS.
---

# Own computer or VPS

The server is one binary for Windows, macOS and Linux.

```bash
npm install --global glyph-server   # or download glyph-server from GitHub releases
glyph setup                          # a few questions, writes server.toml
glyph                                # run it
glyph service install                # start at boot
```

`glyph setup` can turn on automatic HTTPS with Let's Encrypt for your domain.
Install yt-dlp and FFmpeg for YouTube; r-dlp is used when available.

## Change options

```bash
glyph config list
glyph config set rate_limit_per_min 120
glyph config set require_account true
glyph config set tls.domain glyph.example.com
glyph config set lastfm_api_key        # asks without echo
glyph config unset rate_limit_per_min
glyph doctor
```

`glyph config list` shows every option, its value, where it comes from
(`server.toml`, an environment variable or the default) and what it does. API
keys are never printed. Restart the server after a change.

| Option | Default | Meaning |
| --- | --- | --- |
| `bind` | `0.0.0.0:8787` | address to listen on (443 with TLS) |
| `public_url` | - | URL your apps use |
| `cache_dir`, `cache_entries` | memory, 10000 | response cache |
| `trust_proxy` | false | read client IPs from a reverse proxy |
| `rate_limit_per_min` | 60 | anonymous requests per minute and IP |
| `require_account` | false | only signed-in apps |
| `proxy_audio` | true | stream audio through the server |
| `ytdlp_path` | PATH | yt-dlp executable |
| `web_dir` | - | folder of a built [web player](../using-glyph/web-player.md) to serve at `/web` (env `GLYPH_WEB_DIR`) |
| `account_max_mb` | 50 | space per account in MB (synced data and pictures) |
| `max_accounts` | 0 | maximum total accounts allowed on this server; `0` = no limit (env `GLYPH_MAX_ACCOUNTS`) |
| `min_app_version` | - | oldest app version accepted; older apps get `426 app_outdated` (env `GLYPH_MIN_APP_VERSION`) |
| `service_domain` | - | site every link and redirect points to (docs, status, product hosts); empty = `glyph.my` (env `GLYPH_SERVICE_DOMAIN`) |
| `tls.domain`, `tls.email` | - | automatic HTTPS |
| `keys.*` | - | provider API keys |

Every option also has an environment variable (shown by `glyph config list`),
which wins over the file, handy for Docker.

## Private server

```bash
glyph access          # require a shared bearer; the app asks for it once
glyph access --disable
```

## Related error codes

Common codes on self-hosted native servers:

* [`gx-auth-021`](../help/error-codes.md#gx-auth-021) / [`gx-auth-022`](../help/error-codes.md#gx-auth-022): Server access token required or HTTPS missing
* [`gx-srv-015`](../help/error-codes.md#gx-srv-015) / [`gx-srv-017`](../help/error-codes.md#gx-srv-017): Admin API disabled or admin login failed/locked out
* [`gx-srv-019`](../help/error-codes.md#gx-srv-019) / [`gx-srv-021`](../help/error-codes.md#gx-srv-021): Video streaming disabled or audio/video proxy failed

See [Error codes: Server](../help/error-codes.md#srv-server) and [errors.glyph.my/area/srv](https://errors.glyph.my/area/srv).
