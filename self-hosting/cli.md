---
description: Search Glyph CLI commands, manage accounts and servers, preview changes and use JSON reports in scripts and AI agents.
---

# CLI reference

Use `glyph` to run a [native server](native.md), deploy a [Cloudflare
Worker](cloudflare.md) or manage a running server. Install the CLI with
Node.js 22 or newer. The npm package downloads the matching native release
and checks its signed checksum and version.

```bash
npm install --global glyph-server
glyph version
glyph help
glyph help all
glyph commands accounts
glyph accounts delete --help
```

`glyph help` shows the commands most people need and `glyph help all` lists
every command. On a computer where nothing is set up, `glyph` alone shows
what to do first. Use `glyph serve` to start a server with default settings.

Terminals show colors: green works, yellow needs a look, red failed. Files and
pipes get plain text. Turn colors off with `--no-color` or the `NO_COLOR`
environment variable.

## Connect to a server

Use the admin password you chose during setup. Replace the example address
with your own server. To check a public server before signing in, run
`glyph version server --server https://api.example.com`.

```bash
glyph login https://api.example.com
glyph servers
glyph status --quick
glyph stats
```

On a native server, `glyph logs -n 50 -f` prints the last 50 lines and follows
new entries until you press Ctrl+C. Use `glyph use <url>` to switch
the default server, or add `--server <url>` to target one command. Run
`glyph logout --server <url>` to forget that login.

**Check the target before editing.** `glyph accounts`, `glyph stats` and
`glyph logs` use the selected server. `glyph config` and `glyph companion`
operate on this machine unless you pass `--server <url>`. For a generated
Worker project, use [`--worker-config`](#settings-one-command-three-places).

## Find commands and options

`glyph commands` lists the installed commands. Add words to search command
paths, descriptions and option names. Every word must match. Run `glyph help accounts list`
or `glyph accounts list --help` for one command.

To enable tab completion for the current shell, run the matching command.

| Shell | Command |
| --- | --- |
| Bash | `source <(glyph completions bash)` |
| Zsh with completion enabled | `source <(glyph completions zsh)` |
| Fish | `glyph completions fish \| source` |
| PowerShell | `glyph completions powershell \| Out-String \| Invoke-Expression` |

`glyph completions elvish` prints an Elvish completion script.
`glyph man > glyph.1` writes a manual page.

## For AI agents

Start with the command reference from the installed binary. These examples
read information or preview a change.

```bash
glyph commands accounts delete --json
glyph help accounts delete --json
glyph doctor --offline --json
glyph status --quick --json
glyph accounts list -q alex --all --json
glyph accounts delete alex --server https://api.example.com --dry-run --json
```

| Output | What to read |
| --- | --- |
| `commands --json` | `version`, `global_options` and `commands`. Each entry includes a path, usage and arguments with required flags and choices where available. A search with no matches returns `"commands": []`. |
| `help <command> --json` | `help` contains the formatted help text. |
| `status --quick --json` | `server` is `null` if none is selected. With a selected server, `stats` is `null` because the CLI skips that request. |
| `logs --json` | One JSON object per line with a `line` field. Use `--follow` to keep streaming. |
| `setup --non-interactive --json` | Saved path, admin status, provider checks and warnings. |

**JSON controls output.** Most live changes skip confirmation in JSON mode
or without a terminal. Use `--dry-run` for a preview and check the target
before applying changes. [Permanent account deletion](accounts.md#delete-an-account)
requires explicit `--yes` in both cases. A preview never authorizes a later run.

Read stdout and the [exit code](#exit-codes) together. Command errors include
`error.code`, `error.kind`, `error.message` and `error.hint`. Diagnostics can
return a report with a failing exit code. Interactive prompts, system service
output, Compose and Wrangler deployments use text mode.

For more context, use the [Markdown reference](https://docs.glyph.my/self-hosting/cli.md),
[all pages in one file](https://docs.glyph.my/llms-full.txt) or the
[docs MCP server](../getting-started/ask-an-ai.md).

## Common tasks

| Goal | Command |
| --- | --- |
| See everything at a glance | `glyph status` |
| Find an option or command | `glyph commands storage` |
| Check the selected server without loading stats | `glyph status --quick` |
| Check this machine without external services | `glyph doctor --offline` |
| Find out why YouTube does not play | `glyph check companion` |
| Stop a server from using its YouTube companion (everyone) | `glyph companion off --server <url>` |
| Answer every companion request with 403 (on the companion machine) | `glyph companion off` |
| Let only signed-in apps use the server | `glyph config set require_account true --server <url>` |
| Allow fewer requests per client | `glyph config set rate_limit_per_min 30 --server <url>` |
| Limit YouTube songs per user and day | `glyph limits --youtube-per-day 200` |
| Ban an account, its addresses and its devices | `glyph ban account somehandle` |
| Ban an address or a range | `glyph ban ip 203.0.113.0/24` |
| Ban one device (survives reinstalling the app) | `glyph ban device somehandle <device-id>` |
| Lift a ban | `glyph unban somehandle` (or the ban id, IP, hash) |
| No rate limits for this computer while testing | `glyph grace me --for 2h` |
| See who has a grace, and for how long | `glyph grace list` |
| Send a message to every open app | `glyph announce send "Back in 5 minutes"` |
| Also show it to people who open Glyph later | `glyph announce send "Text" --title "News" --keep --days 14` |
| See or remove kept messages | `glyph announce list`, `glyph announce remove <id>` |
| Change a short link without a deploy | `glyph links set discord --to https://discord.gg/abc` |
| Hide a link in the apps | `glyph links hide tiktok` |
| Sign out the devices of an account | `glyph accounts revoke somehandle` |
| Preview permanent account deletion | `glyph accounts delete somehandle --dry-run` |
| List every matching account | `glyph accounts list -q alex --all` |
| Cap total accounts on the server | `glyph accounts max-accounts 100` (`0` = no limit) |
| Set storage limit per account | `glyph accounts storage-limit 50` (in MB) |
| Lock a self-hosted server with a shared token | `glyph access` |
| Give one account more devices | `glyph accounts limit somehandle 10` |
| Let an account use the admin dashboard in the app | `glyph accounts admin somehandle` (`--off` takes it away) |
| Stop AI assistants from controlling apps through the server | `glyph mcp off` |
| Watch the native server log | `glyph logs --follow` |
| Switch between servers | `glyph servers`, `glyph use <url>` |
| Update a self-hosted server | `glyph update server` |

## Global options

| Option | Does |
| --- | --- |
| `--json` | machine-readable output, errors included |
| `--dry-run` | show what a change would do, change nothing |
| `-y`, `--yes` | do not ask before changes |
| `--no-color` | plain text without colors (env `NO_COLOR`) |
| `--config <file>` | `server.toml` to use (env `GLYPH_CONFIG`, default `./server.toml`) |
| `--bind <addr>` | address to listen on (default `0.0.0.0:8787`) |
| `--version` | CLI version |

## Exit codes

| Code | Meaning | What to do |
| --- | --- | --- |
| 0 | done | |
| 1 | other error | read the message |
| 2 | wrong or missing arguments | `glyph <command> --help` |
| 3 | not logged in to that server | `glyph login <url>` |
| 4 | server not reachable | check the address: `glyph check server --server <url>` |
| 5 | wrong password, expired login or insufficient permissions | check the required role and sign in again if necessary |
| 6 | not found (account, device, ban, or an older server) | check the name; `glyph update server` |
| 7 | you answered "no", nothing changed | |

`glyph doctor --json` returns `ok`, `failures`, `warnings` and a list of
`checks`. Each check gives a section, status, message and, where applicable,
a suggested fix. Warnings alone leave the exit code at 0. Failed checks
return the report and exit 1.

## Status, versions and updates

Use `cli`, `server`, `companion` or `r-dlp` to select one component.
`version` and `check` also accept `all`. Update one component at a time.

| Command | Does |
| --- | --- |
| `glyph status [--server <url>] [--quick]` | CLI version, selected server, sources and limits. The full view also loads usage stats, accounts and bans |
| `glyph version [target]` | installed and running versions (default `cli`) |
| `glyph check [target]` | connectivity, tools (r-dlp, yt-dlp, FFmpeg) and newer releases (default `all`) |
| `glyph update [target] [--check]` | update one component (default `cli`); `--check` only looks |
| `glyph doctor [--offline]` | check config, tools and local port. Online checks also test keys, public reachability and updates |

`glyph version` works even if the local config is broken. Use `--local` to
inspect tools on this machine when a remote server is selected.
`glyph check companion --server <url>` checks the remote companion and
its tools. For a Docker installation, run
`glyph check companion --compose-dir /path/to/project` on the Docker host.
For Cloudflare, use `glyph update server --worker-config wrangler.json`.

## Settings: one command, three places

Choose the target explicitly when you change live settings or a Worker project.

| Where | Command | Applies |
| --- | --- | --- |
| `server.toml` on this machine | `glyph config set rate_limit_per_min 120` | on the next start |
| a running server (logged in) | `glyph config set rate_limit_per_min 120 --server <url>` | at once |
| a Cloudflare project (npm) | `glyph config set RATE_LIMIT_PER_MIN 120 --worker-config wrangler.json` | on the next `glyph deploy` |

| Command | Does |
| --- | --- |
| `glyph config list` | every option, its value, where it comes from and its default |
| `glyph config get <key>` | one option (`keys.*` only shows whether it is set) |
| `glyph config set <key> [value]` | change an option. On a terminal, omit a secret to enter it without echo |
| `glyph config set <key> --stdin` | read one nonempty line for a local or live setting. Omit the positional value. |
| `glyph config unset <key>` | back to the default |
| `glyph config path` | path of `server.toml` |

Preview a local edit or pass a secret through a pipe.

```bash
glyph config set rate_limit_per_min 120 --dry-run --json
glyph config get rate_limit_per_min --json
printf '%s\n' "$LASTFM_API_KEY" | glyph config set keys.lastfm_api_key --stdin --json
```

Local `get --json` and `list --json` report the value, source, environment variable and
default. Keys only show whether they are set. Local edits report the previous
and proposed file values and any environment variable overriding the file.
A dry run validates the edit without writing the file. Live limit previews
show the changed fields with `from` and `to` values.

Live settings (`--server`): `require_account`, `rate_limit_per_min`,
`youtube_daily_budget_units`, `youtube_per_day`, `import_max_pages`,
`playlist_max_tracks`, `companion_enabled`, `mcp_relay`, `audio_cache_days`, `audio_cache_max_gb`, `d1_max_mb`, `account_max_mb`,
`max_accounts`, `min_app_version`, `stable_app_version`, `latest_app_version`
and `keys.<name>`. Only the native server accepts live key changes.
For a Worker, use [Cloudflare secrets](cloudflare.md#change-options).

## Own server

| Command | Does |
| --- | --- |
| `glyph serve` | run the server. `glyph` alone does the same once `server.toml` exists |
| `glyph setup` | answer a few questions, writes `server.toml` |
| `glyph service install\|uninstall\|status` | run at boot (systemd, launchd, Windows service) |
| `glyph access` | require a shared bearer token (asked for twice, 32-256 characters) |
| `glyph access --disable` | make the server public again |
| `glyph companion on\|off\|status` | switch the YouTube companion on this machine |

`glyph access` and `glyph companion` take effect within seconds, no restart.
`glyph companion off` on the companion machine answers every request with
403; YouTube pauses on the server that uses it. To make a server stop using
its companion instead, add `--server <url>`.

`glyph hash-password` prints an Argon2id hash of an admin password (env
`GLYPH_ADMIN_PASSWORD`, or asked) for Docker and Cloudflare secrets.

### setup flags

| Flag | Does |
| --- | --- |
| `--non-interactive` | no questions; everything from flags and environment |
| `--force` | overwrite an existing config file |
| `--skip-tests` | do not test keys against the providers |
| `--mode local\|tunnel\|proxy\|tls` | how the server is reached (default `local`) |
| `--listen <addr>` | address to listen on |
| `--public-url <url>` | URL the apps use, e.g. `https://glyph.example.com` |
| `--tls-domain <host>`, `--tls-email <mail>` | built-in HTTPS with Let's Encrypt (mode `tls`) |
| `--admin-password-file <file>` | admin password; or env `GLYPH_ADMIN_PASSWORD` / `GLYPH_ADMIN_PASSWORD_HASH` |

### service flags

`--user` installs for the current user only (Linux/macOS, no root);
`--system` installs a system daemon on macOS (needs sudo).

## Cloudflare

These commands come with the npm package. The native CLI points you to it
when you run a Cloudflare command.

| Command | Does |
| --- | --- |
| `glyph setup cloudflare [--dir dir]` | create the Cloudflare resources and deploy |
| `glyph deploy [--config wrangler.json]` | deploy again |
| `glyph cloudflare list` | values in `wrangler.json` |
| `glyph cloudflare set <NAME> <value>` | change a value, then `glyph deploy` |
| `glyph cloudflare unset <NAME>` | back to the default, then `glyph deploy` |
| `glyph cloudflare secret <NAME>` | store a secret in Cloudflare (asked hidden, applies at once) |
| `glyph cloudflare domain <host>` | serve on your own domain |

Values: `RATE_LIMIT_PER_MIN`, `YOUTUBE_DAILY_BUDGET_UNITS`, `REQUIRE_ACCOUNT`,
`ACCOUNT_MAX_MB`, `MAX_ACCOUNTS`, `MIN_APP_VERSION`,
`PUBLIC_ORIGIN`, `SHARE_ORIGIN`, `SERVICE_DOMAIN`, `YTDLP_SERVICE_URL`. Secrets: provider keys
such as `YOUTUBE_API_KEY`,
`YTDLP_SERVICE_TOKEN`, `COMPANION_ADMIN_TOKEN`, `COMPANION_ACCESS_CLIENT_ID`,
`COMPANION_ACCESS_CLIENT_SECRET` and `GLYPH_SERVER_BEARER`;
`glyph cloudflare --help` lists them all. `glyph cloudflare secret
GLYPH_SERVER_BEARER` locks every page the Worker serves except `/v1/health`:
the apps, but also its site, docs, `/p/` links and jam invites.

## Remote management

Log in with the server owner's admin password. The CLI keeps a refresh
token in the OS keychain. If the keychain is unavailable, the CLI warns
you and uses a private profile file. It never saves the password.

For scripts, pipe the password through standard input.

```bash
printf '%s\n' "$ADMIN_PASSWORD" | glyph login https://api.example.com --password-stdin --json
```

### Short and long forms

Commands for a running server need no prefix: `glyph limits`, `glyph ban`,
`glyph keys`. The older long forms such as `glyph remote limits` and
`glyph remote ban` continue to work in existing scripts.

```bash
glyph accounts list --search alex --all --json
glyph accounts show @alex
glyph accounts delete @alex --dry-run
```

An account list returns up to 100 accounts by default. Use `--limit` to pick
a page size from 1 to 500 and `--offset` to skip rows. With `--all`, the CLI
fetches every matching page starting at that offset, using 500 rows per
request by default. The JSON result has one `accounts` array. The `limit`
field is the page size. If totals change or the server repeats accounts,
the CLI stops with an error so you can retry the search.

### Remote commands

| Command | Does |
| --- | --- |
| `glyph login <url> [--password-stdin]` | log in with the admin password |
| `glyph logout` | forget the login |
| `glyph servers` | servers you are logged in to (`*` = default) |
| `glyph use <url>` | make a logged-in server the default |
| `glyph status --quick` | version, uptime, sources, limits, companion |
| `glyph stats` | accounts, active users (1/7/30 days), bans, cache |
| `glyph keys [list]` | keys, masked |
| `glyph keys set <name> [value]` | store a key (asked hidden when no value) |
| `glyph keys unset <name>` | remove a key |
| `glyph keys test <provider>` | test a source's keys: `youtube`, `jamendo`, `soundcloud`, `spotify`, `lastfm`. A refused Last.fm key shows the reason |
| `glyph cache [stats\|clear]` | cache statistics or clear it |
| `glyph limits [flags]` | show limits, or change them with the flags below |
| `glyph mcp [on\|off\|status]` | AI assistants (MCP) through this server |
| `glyph accounts list [--search <q>] [--limit <n>] [--offset <n>] [--all]` | handle, devices, sync size, last seen and ban state. `-q` is short for `--search` |
| `glyph accounts max-accounts [n]` | maximum total accounts on this server (`0` = no limit) |
| `glyph accounts storage-limit [mb]` | space per account in MB: synced data and pictures (1-10000) |
| `glyph accounts default-limit [n]` | device limit for accounts without their own (1-100) |
| `glyph accounts show <handle>` | storage, follows, badges, companion blocks, device limits and signed-in devices |
| `glyph accounts delete <handle>` | [permanently delete an account](accounts.md#delete-an-account) as the server owner. Preview with `--dry-run` |
| `glyph accounts limit <handle> <n\|default>` | one account's own device limit |
| `glyph accounts revoke <handle> [device]` | sign out one device, or all of them |
| `glyph accounts admin <handle> [--off]` | admin role: the account sees the server dashboard in the app |
| `glyph accounts reset-profile <handle> [--avatar] [--banner]` | remove the account's profile picture and/or banner (default: both) |
| `glyph accounts badges <handle> [team] [plugin] [supporter] [bugcatcher]` | set the badges shown on the profile; no names removes them all. The `early` badge is given automatically |
| `glyph logs [-n 100] [--follow]` | recent native server log lines |
| `glyph update server [--check]` | install a server update, `--check` only looks |

Key names: `youtube_api_key`, `jamendo_client_id`, `soundcloud_client_id`,
`soundcloud_client_secret`, `spotify_client_id`, `spotify_client_secret`,
`lastfm_api_key`.

### limits flags

| Flag | Does |
| --- | --- |
| `--require-account true\|false` | API and media only for signed-in apps |
| `--rate <n>` | requests per minute per client |
| `--youtube-budget <units>` | YouTube API units per day |
| `--youtube-per-day <n>` | YouTube songs per account and day; `0` = no limit |
| `--import-pages <n>` | max pages per playlist import |
| `--playlist-max-tracks <n>` | max songs per playlist (1-50000) |
| `--audio-days <n>` | days companion audio stays in R2 (Worker) |
| `--cloudflare-plan auto\|free\|paid` | which Cloudflare plan the Worker sizes its work for (Worker, default `auto`) |
| `--r2-max-gb <n>` | total R2 storage ceiling (Worker) |
| `--d1-max-mb <n>` | D1 database ceiling (Worker) |
| `--account-max-mb <n>` | space per account in MB: synced data and pictures (default 50) |
| `--max-accounts <n>` | maximum total accounts allowed on this server (`0` = no limit) |
| `--min-app-version <ver\|none>` | oldest Glyph app version still accepted (`none` = every version) |
| `--stable-version <ver\|none>` | app release the Stable update channel offers (`none` = GitHub's normal releases) |
| `--latest-version <ver\|none>` | app release the Latest update channel offers (`none` = the newest release) |

## Bans

A banned client gets `403 banned` on every request, before the server does
anything else. Bans apply at once on the server you talk to and on every
Cloudflare location within a minute.

| Command | Bans |
| --- | --- |
| `glyph ban account <handle>` | the account, the last address of each of its devices and their hardware |
| `glyph ban account <handle> --no-ip --no-hardware` | only the account |
| `glyph ban device <handle> <device-id>` | one device: its hardware and last address |
| `glyph ban ip <address\|range>` | an IPv4/IPv6 address or CIDR range, e.g. `203.0.113.0/24` |
| `glyph ban hardware <hash>` | a hardware hash from `accounts show` |
| `glyph ban install <id>` | one app installation |
| `glyph ban list` | every ban in force, with its id |
| `glyph unban <target>` | a ban id, `@handle` (the account and everything banned with it), an address/range or a hash |

Every `ban` takes `--reason <text>` (a note for you, never shown to the
user) and `--days <n>` (lifted after that; default: until `unban`).

How it works, and what the server keeps:

- **Addresses**: devices of an account remember a salted hash of the address
  they last used, never the address itself. Banning the account bans those
  hashes. Addresses you type in (`ban ip`) are stored as written.
- **Hardware**: the app sends a SHA-256 of the computer's or phone's machine id
  with a Glyph-only salt. It survives reinstalling the app, reveals nothing
  else about the device, and differs from what other apps derive.
- A device seen before this version has no hashes yet; it gets them with its
  next request. Until then, ban the account.
- Bans live in `bans.json` next to `server.toml` (own server) or in D1
  (Cloudflare). At most 10,000 bans.

### Grace: no automatic limits for testers and agents

A grace lifts the requests per minute, the automatic 15-minute block and the
YouTube songs per day, for a while. A block that is already running stops
counting too.

| Command | Who gets it |
| --- | --- |
| `glyph grace me` | this computer's internet address: apps, browsers and agents on it (IPv4 and IPv6) |
| `glyph grace ip <address\|range>` | an address, or a range up to `/16` (IPv6: `/32`) |
| `glyph grace account <handle>` | an account, wherever it is signed in |
| `glyph grace list` | shows everyone who has one, with id, time left and note |
| `glyph grace remove <target>` | ends it early: id, `@handle`, address, range or `me` |

`--for <time>` sets how long (`30m`, `2h`, `7d`; default `24h`, at most `90d`)
and `--note <text>` says what it is for. Giving it again starts the time anew.
Add `--yes` in scripts.

- It ends on its own and applies everywhere within a minute.
- Bans, the sign-in requirement, and the limits on sign-ins and on single
  features (such as reports or follows) stay in force.
- Everyone behind the same router shares its address, and so its grace.
- One IPv6 address counts as its `/64`. The addresses are stored as written,
  next to the bans.

Admin API: `GET /admin/v1/grace`, `POST /admin/v1/grace` with
`{"target": "me" | "ip" | "account", "value": "...", "minutes": 120, "note": "..."}`
and `POST /admin/v1/grace/remove` with `{"target": "..."}`.

### Links: change them without a deploy

The short links (`glyph.my/x`, ...) and the list under **Settings > About** in
the apps are built into the server. `glyph links` changes them while it runs.
It works on servers with accounts (Cloudflare).

| Command | Does |
| --- | --- |
| `glyph links list` | every link, where it goes and whether the apps show it |
| `glyph links set <name> --to <https address>` | adds `/<name>` or changes where it goes |
| `glyph links set <name> --label <text> --icon <icon> --position <n>` | how and where the apps show it; a new link needs a label to be listed there |
| `glyph links hide <name>`, `glyph links show <name>` | takes it out of the apps' list or puts it back; the address keeps working |
| `glyph links reset <name>` | back to the built-in link; removes one you added |

Apps and browsers show a change within about 5 minutes. The update feeds
(`/updates/...`) and `/status` cannot be changed this way.

Admin API (owner only for changes): `GET /admin/v1/links`, `PUT /admin/v1/links` with
`{"name": "discord", "to": "https://...", "label": "Discord", "icon": "discord", "position": 4, "hidden": false}`
(only the fields you send change) or `{"name": "discord", "reset": true}`.

More: [limits and protection](limits.md), [YouTube companion](companion.md),
[own computer or VPS](native.md), [Cloudflare](cloudflare.md),
[privacy](../privacy.md).
