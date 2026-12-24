---
description: Run the Glyph server as one binary on Windows, macOS, Linux or a VPS, with automatic HTTPS.
---

# Own computer or VPS

The server is one binary for Windows, macOS and Linux.

```bash
npm install --global glyph-server
glyph setup
glyph doctor --offline
glyph serve
```

`glyph setup` writes `server.toml` and can enable automatic HTTPS with
Let's Encrypt. `glyph serve` runs in the foreground. To start at boot,
stop the foreground process with Ctrl+C and run `glyph service install`.
Install yt-dlp and FFmpeg for YouTube. Glyph uses r-dlp when available.

## YouTube and downloads

A native server has no accounts. It searches YouTube and imports playlists, but
since server 0.19.0 it does not stream YouTube audio or video or serve
downloads: those need a signed-in account. Apps connected to it use your other
sources first, else play the song in the official YouTube player, and cannot
download songs. For YouTube streaming and downloads through a server, use
[Cloudflare](cloudflare.md) with a [companion](companion.md).

## Change options

```bash
glyph config list
glyph config set rate_limit_per_min 120 --dry-run
glyph config set rate_limit_per_min 120
glyph config get rate_limit_per_min --json
glyph doctor --offline
```

`--dry-run` validates the edit and displays the proposed change without
writing the file. `glyph config path` shows which file the CLI uses. Pass
`--config <file>` if the server runs with a different one. Restart the
server after a file edit, or [change a live setting](cli.md#settings-one-command-three-places)
with `--server <url>`.

`glyph doctor --offline` checks local settings, tools and the listening
port. Run `glyph doctor` to also test configured provider keys, the public
URL and available updates.

| Option | Default | Meaning |
| --- | --- | --- |
| `bind` | `0.0.0.0:8787` | address to listen on (443 with TLS) |
| `public_url` | - | URL your apps use |
| `cache_dir`, `cache_entries` | memory, 10000 | response cache |
| `trust_proxy` | false | read client IPs from a reverse proxy |
| `rate_limit_per_min` | 60 | anonymous requests per minute and IP |
| `require_account` | false | only signed-in apps; leave it off here, a native server has no accounts and would refuse everyone |
| `proxy_audio` | true | stream audio through the server |
| `ytdlp_path` | PATH | yt-dlp executable |
| `web_dir` | - | folder of a built [web player](../using-glyph/web-player.md) to serve at `/web` (env `GLYPH_WEB_DIR`) |
| `account_max_mb` | 50 | space per account in MB (synced data and pictures) |
| `max_accounts` | 0 | maximum total accounts allowed on this server; `0` = no limit (env `GLYPH_MAX_ACCOUNTS`) |
| `min_app_version` | - | oldest app version accepted; older apps get `426 app_outdated` (env `GLYPH_MIN_APP_VERSION`) |
| `service_domain` | - | site every link and redirect points to (docs, status, product hosts); empty = `glyph.my` (env `GLYPH_SERVICE_DOMAIN`) |
| `tls.domain`, `tls.email` | - | automatic HTTPS |
| `keys.*` | - | provider API keys |

Run `glyph config list --json` to see each option's source and default.
Where an environment variable is supported, it takes precedence over the
file. For [API keys](providers-and-keys.md#set-keys), local output only
shows whether a key is set.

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
