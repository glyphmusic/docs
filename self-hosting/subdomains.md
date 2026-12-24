---
description: How Glyph separates Music, Browser, Glyph ID, Docs, Errors, and API across subdomains while staying single-domain friendly for self-hosting.
---

# Subdomains and routing

Official Glyph runs each product and reference surface on its own subdomain under `glyph.my`, served from the same `glyph-server` Worker and storage bindings. Self-hosted servers and `localhost` automatically fall back to local relative paths so no extra DNS setup is required.

{% hint style="info" %}
Glyph Browser is not shown on the official site until its release: there is no
`browser.glyph.my`, no Browser download, and `/browser` answers 404. The Browser
rows below apply once it is shown (Worker variable `SITE_BROWSER = "1"`).
{% endhint %}

## Official subdomain map

Every site has its own ASCII vector mark in the top-left titlebar, a matching muted product label (`glyph | Music`, `glyph | Browser`, `glyph | ID`, `glyph | Docs`, `glyph | Errors`), and its own SVG favicon so open browser tabs are easy to tell apart.

| Host | Purpose | Titlebar mark | Favicon |
| --- | --- | --- | --- |
| `https://glyph.my` | Main Glyph hub, multi-product `/download` switcher, `/plugins`, `/changelog`, `/privacy`, `/p/*`, `/web/*` | ASCII note | `/favicon-music.svg` |
| `https://music.glyph.my` | Glyph Music landing page, Music-only `/download`, `/web/*`, `/plugins` | ASCII note + `Music` | `/favicon-music.svg` |
| `https://browser.glyph.my` | Glyph Browser landing page and Browser-only `/download` | ASCII compass + `Browser` | `/favicon-browser.svg` |
| `https://id.glyph.my` | Glyph ID account hub (`/`), device management, security, OAuth approval (`/#oauth=<id>`) | ASCII padlock + `ID` | `/favicon-id.svg` |
| `https://docs.glyph.my` | Live documentation rendered from `glyphmusic/docs` + public Docs MCP (`/mcp`) | ASCII note + `Docs` | `/favicon-music.svg` |
| `https://errors.glyph.my` | Compiled `GX-AREA-NNN` error code directory + public Errors MCP (`/mcp`) | ASCII note + `Errors` | `/favicon-music.svg` |
| `https://api.glyph.my` | Canonical API origin (`PUBLIC_ORIGIN`), `/v1/*`, OAuth issuer, and authenticated MCP relay (`/mcp`) | API only (HTML pages redirect) | - |

## Product-specific `/download` pages

The `/download` route adapts automatically based on the incoming `Host` header:

* **`music.glyph.my/download`:** locks to Glyph Music releases, hides the product switcher, shows Music installation notes, and puts a link to Glyph Browser in the sidebar.
* **`browser.glyph.my/download`:** locks to Glyph Browser releases, hides the product switcher, uses the compass mark and `/favicon-browser.svg`, shows Browser notes, and links to Glyph Music in the sidebar.
* **`glyph.my/download` (and self-hosted `/download`):** shows the product switcher for both Glyph Music and Glyph Browser (`?app=music` or `?app=browser`).

## Backwards compatibility and redirects

All legacy URLs and shipped app integrations continue to work without breaking changes:

| Request | Behavior on `*.glyph.my` | Behavior on self-hosted / `localhost` |
| --- | --- | --- |
| `glyph.my/id`, `music.glyph.my/id`, `api.glyph.my/id` | `301` to `https://id.glyph.my/` | Serves Glyph ID directly at `/id` |
| `glyph.my/browser`, `music.glyph.my/browser`, `id.glyph.my/browser` | `301` to `https://browser.glyph.my/` | Serves Browser landing directly at `/browser` |
| `*.glyph.my/docs*` (except `docs.*`) | `301` to `https://docs.glyph.my...` | Serves docs directly at `/docs` |
| `*.glyph.my/errors*` (except `errors.*`) | `301` to `https://errors.glyph.my...` | Serves error directory directly at `/errors` |
| `glyph.my/docs/mcp`, `api.glyph.my/docs/mcp` | Serves Docs MCP directly (no redirect on `POST`) | Serves Docs MCP directly |
| `glyph.my/errors/mcp`, `api.glyph.my/errors/mcp` | Serves Errors MCP directly (no redirect on `POST`) | Serves Errors MCP directly |
| `http://*.glyph.my/*` and `www.glyph.my/*` | `301` to canonical `https://` host | Left as configured |

`PUBLIC_ORIGIN` remains `https://api.glyph.my`, so existing desktop, Android, web, and OAuth/MCP clients keep their issuer (`iss`), login URLs, and `/v1/*` routes untouched.

## WebAuthn passkeys across subdomains

Because passkeys are bound to `ACCOUNT_RP_ID`, setting `ACCOUNT_RP_ID = "glyph.my"` allows one passkey to sign in across every `*.glyph.my` subdomain, as long as each browser origin that hosts `/account/login/<id>` is listed in `ACCOUNT_EXTRA_ORIGINS`:

```toml
PUBLIC_ORIGIN = "https://api.glyph.my"
ACCOUNT_RP_ID = "glyph.my"
ACCOUNT_EXTRA_ORIGINS = "https://id.glyph.my,https://music.glyph.my,https://glyph.my"
```

When a user clicks **Password or passkey** or **Manage sign-in** on `id.glyph.my`, the page opens `/account/login/<id>` on the same origin (`https://id.glyph.my/account/login/<id>`) so WebAuthn verification succeeds and sessions stay cleanly scoped to `id.glyph.my`.

## Public MCP host isolation

`docs.glyph.my` and `errors.glyph.my` are dedicated public hosts:

* `POST https://docs.glyph.my/mcp` serves the public Docs MCP server (`search_docs`, `read_doc`, `list_docs`, `lookup_error`, `search_errors`, `list_error_areas`).
* `POST https://errors.glyph.my/mcp` serves the public Errors MCP server (`lookup_error`, `search_errors`, `list_error_areas`).
* Account routes (`/v1/account/*`, `/oauth/*`, `/.well-known/oauth-*`) are skipped on `docs.*` and `errors.*`, so MCP clients probing `/.well-known/oauth-protected-resource` on those hosts never get redirected into account OAuth.

## Configuring subdomains on Cloudflare

In `crates/glyph-server-worker/wrangler.toml`, every subdomain attaches to the same Worker. Subdomains use `custom_domain = true` (Cloudflare provisions DNS records and TLS certificates automatically); `glyph.my` and `www.glyph.my` use zone routes and need proxied DNS records:

```toml
routes = [
  { pattern = "api.glyph.my", custom_domain = true },
  { pattern = "id.glyph.my", custom_domain = true },
  { pattern = "music.glyph.my", custom_domain = true },
  { pattern = "docs.glyph.my", custom_domain = true },
  { pattern = "errors.glyph.my", custom_domain = true },
  { pattern = "glyph.my/*", zone_name = "glyph.my" },
  { pattern = "www.glyph.my/*", zone_name = "glyph.my" },
]
```

On a single-domain self-hosted deployment (for example `https://music.example.com`), you do not need any of those extra routes: `site.rs` detects non-`glyph.my` hosts and serves `/`, `/id`, `/browser`, `/download`, `/docs`, `/errors`, `/web/`, and `/v1/*` directly from that single host.
