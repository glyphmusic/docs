---
description: Run your own Glyph server on Cloudflare or on your own machine, and which to choose.
---

# Self-hosting overview

The app works with the public Glyph server, but every part can run on your own.

| Option | Good for | Accounts and sync | YouTube |
| --- | --- | --- | --- |
| [Cloudflare](cloudflare.md) | free hosting, your own domain | yes (D1) | with a [companion](companion.md) |
| [Own computer or VPS](native.md) | full control, one binary | not yet | search built in (r-dlp / yt-dlp), songs play in the official YouTube player |

Install the [Glyph CLI](cli.md) with Node.js 22 or newer. You can search
available commands before setting up a server.

```bash
npm install --global glyph-server
glyph commands setup
glyph version
```

For an existing server, [sign in as the owner](cli.md#connect-to-a-server)
and use `glyph status --quick` to check the selected server. To diagnose
this machine without contacting external services, run `glyph doctor --offline`.
Scripts and AI agents can [discover commands and read JSON reports](cli.md#for-ai-agents).

On every server, music downloads and YouTube streamed through it need a
signed-in account (see [limits](limits.md#what-always-needs-an-account)).

Point the app at your server under **Settings › Server**.

{% hint style="info" %}
The server treats every app as untrusted: device limits, rate limits, sizes and
access rules are enforced on the server only.
{% endhint %}

Next: [sources and API keys](providers-and-keys.md), [accounts](accounts.md) and
[limits](limits.md). The full operator guide is
[SELF_HOSTING.md](https://github.com/glyphmusic/server/blob/main/docs/SELF_HOSTING.md).

## Related error codes

Every JSON error returned by `glyph-server` includes a `GX-AREA-NNN` code in `error_code` (or `code` on `/internal/*` and OAuth routes). See [Error codes: Server](../help/error-codes.md#srv-server) (`GX-SRV-*`) and [Companion](../help/error-codes.md#cmp-companion) (`GX-CMP-*`), or query [errors.glyph.my/area/srv](https://errors.glyph.my/area/srv).
