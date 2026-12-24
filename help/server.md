---
description: Fixes for your own Glyph server, the YouTube companion and AI assistants: unreachable, no YouTube, 429 errors, storage full.
---

# Your own server

See [Self-hosting](../self-hosting/overview.md) for setup. Choose a first
check based on what you want to test.

| Check | Command |
| --- | --- |
| Local settings, port and tools | `glyph doctor --offline` |
| Also test API keys, public URL and updates | `glyph doctor` |
| Public health endpoint without an admin login | `glyph version server --server https://api.example.com` |
| Selected server and live limits after login | `glyph status --quick` |
| Last 50 native server log lines, then follow new ones | `glyph logs -n 50 -f` |

Use `glyph doctor --json` to read individual checks and suggested fixes.
See the [CLI exit codes](../self-hosting/cli.md#exit-codes) if a script fails.

## The app says the server is not reachable

1. Open `https://<your-server>/v1/health` in a browser. No answer means the
   server is down or the address is wrong.
2. **Native server:** is it running (`glyph service status`)? Is the port open
   in the firewall and, at home, forwarded on the router?
3. **Cloudflare:** run `glyph deploy` again; a custom domain can take a few
   minutes after the first deploy.
4. **Private server:** the app needs the access token once; **Settings ›
   Server** asks for it. A wrong token is rejected every time.
5. **HTTPS errors** on a native server: the domain must point to the server
   before the certificate can be issued.

## No YouTube

* Streaming YouTube and downloading music through a server needs a signed-in
  account. Guests hear YouTube in its official player. A native server has no
  accounts, so it streams no YouTube and apps connected to it cannot download
  songs (see
  [Own computer or VPS](../self-hosting/native.md#youtube-and-downloads)).
* On Cloudflare, YouTube runs on the [companion](../self-hosting/companion.md).
  Check the Worker switch with `glyph companion status --server <url>`.
  Run `glyph check companion --server <url>` for tool versions and readiness.
* YouTube changed something: restart the companion to fetch the latest r-dlp
  (`docker compose restart companion`), or update with `glyph update companion`.
* If YouTube rejects refreshed links, check the companion's
  [optional Cloudflare One proxy](../self-hosting/companion.md#optional-cloudflare-one-proxy).
  For HTTP 503 on YouTube streams, check that the companion is enabled and
  that its service token matches the Worker's. Cached songs and playback on
  the device may still work. Other sources are unaffected.

## Apps get "429" or "Too many requests"

A rate limit was reached; the app waits and tries again. Twelve rejected
requests in 15 minutes ban that IP, account or device for 15 minutes. Raise the
budget if your users share one network:

```bash
glyph limits --rate 120
```

See [Limits and protection](../self-hosting/limits.md).

## Searches are slow or time out

The server lets eight requests work at the same time, the rest wait up to 15
seconds. Add your own [API keys](../self-hosting/providers-and-keys.md) for
sources with tight quotas, or let users set **Playback & search** to *This device*.

## Radio, similar artists or some sources are missing

They need keys on the server, for example Last.fm for radio. `glyph doctor`
lists which keys are set and work. See
[Sources and API keys](../self-hosting/providers-and-keys.md).

## Cloudflare: storage full or the daily limit reached

* R2 full: old cached audio and covers go first, user images never. Raise the
  ceiling (`glyph limits --r2-max-gb 10`) or keep audio shorter
  (`--audio-days 7`).
* The free plan allows 100,000 requests a day. After that the Worker answers
  with errors until midnight UTC. Jam falls back to asking regularly once its
  70,000 daily pushes are used.

## Accounts do not work

* **"This server has no accounts."**: turn them on, see
  [Accounts on your server](../self-hosting/accounts.md).
* **Passkeys fail**: they only work on the domain they were set up for, over
  HTTPS. See [Domain and passkeys](../self-hosting/accounts.md#domain-and-passkeys).
* If a user hits the device limit, inspect their devices with
  `glyph accounts show <handle>`. You can [sign out an old device or
  raise the limit](../self-hosting/accounts.md#device-limit).
* If deletion fails with `owner_only`, sign in using the server owner's
  admin password. If the API reports `account_changed`, stop and
  [check the ID again](../self-hosting/api.md#confirm-the-account-id).

## AI assistants cannot connect

* **On this computer**: **Settings › Integrations › AI assistants** must be on,
  and the token in the assistant must be the current one; *New token* voids
  the old one.
* **Through the server**: you must be signed in and Glyph must be open. The
  server owner may have turned it off (`glyph mcp on` turns it on).
  "Request declined" means the request was not allowed in Glyph; try again and
  click **Allow** when the codes match.

## Related error codes

See [Error codes: Server](error-codes.md#srv-server) (`GX-SRV-*`), [Companion](error-codes.md#cmp-companion) (`GX-CMP-*`) and [AI Assistants (MCP)](error-codes.md#mcp-ai-assistants-mcp) (`GX-MCP-*`), including:

* [`gx-srv-005`](error-codes.md#gx-srv-005) / [`gx-srv-007`](error-codes.md#gx-srv-007): Rate limit or daily YouTube song limit
* [`gx-srv-021`](error-codes.md#gx-srv-021): Audio or video proxy stream failed
* [`gx-cmp-004`](error-codes.md#gx-cmp-004) / [`gx-cmp-006`](error-codes.md#gx-cmp-006): Companion token mismatch or unavailable
* [`gx-mcp-002`](error-codes.md#gx-mcp-002) / [`gx-mcp-007`](error-codes.md#gx-mcp-007): MCP bearer token invalid or relay timeout

Machine-readable lists: [SRV](https://errors.glyph.my/area/srv) · [CMP](https://errors.glyph.my/area/cmp) · [MCP](https://errors.glyph.my/area/mcp).
