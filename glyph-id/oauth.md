---
description: Integrate "Sign in with Glyph" using OAuth 2.1 with S256 PKCE, Dynamic Client Registration, id.glyph.my approval, and pairwise userinfo.
---

# Sign in with Glyph (OAuth 2.1)

Third-party applications and MCP AI assistants can sign users in with **Glyph ID** using **OAuth 2.1 with S256 PKCE** and Dynamic Client Registration (DCR). The OAuth issuer stays available even when the server's AI assistant relay is disabled.

## Discovery

```text
GET https://api.glyph.my/.well-known/oauth-authorization-server
GET https://api.glyph.my/.well-known/openid-configuration
GET https://api.glyph.my/.well-known/oauth-protected-resource
```

Discovery documents are also served at `https://id.glyph.my/.well-known/oauth-authorization-server` and `https://id.glyph.my/.well-known/openid-configuration` while keeping `issuer = "https://api.glyph.my"` for full backwards compatibility with existing clients.

{% hint style="info" %}
`https://docs.glyph.my` and `https://errors.glyph.my` run public, zero-auth MCP servers and never advertise account OAuth metadata.
{% endhint %}

## Step-by-step flow

### 1. Dynamic client registration (`POST /oauth/register`)

```json
POST https://api.glyph.my/oauth/register
Content-Type: application/json

{
  "client_name": "Example App",
  "redirect_uris": ["https://example.app/callback"],
  "scope": "identity"
}
```

* Redirect URIs must use `https://`, loopback `http://` (`localhost`, `127.0.0.1`, `[::1]`), or a custom app scheme without fragments (`#`) or userinfo (`user@`).
* Clients are public (`token_endpoint_auth_method: "none"`) and must use S256 PKCE.
* Legacy clients that omit `scope` or request `glyph` continue to receive `mcp`.

### 2. Authorization and consent (`GET /oauth/authorize`)

Send the user's browser to:

```text
https://api.glyph.my/oauth/authorize
  ?client_id=<client_id>
  &redirect_uri=<encoded_redirect_uri>
  &response_type=code
  &code_challenge=<base64url(sha256(code_verifier))>
  &code_challenge_method=S256
  &scope=identity
  &state=<random_state>
```

The consent page displays the app name and requested permissions and offers three ways to approve:

1. **Approve in Glyph ID (primary):** opens `https://id.glyph.my/#oauth=<id>` (or `/id#oauth=<id>` on self-hosted servers). Signed-in users see a **Sign in with Glyph** approval card at the top of `id.glyph.my` with the verification code, requested scopes, and **Allow / Deny** buttons. Signed-out users keep `#oauth=<id>` across sign-in and approve immediately afterward.
2. **Or approve in Glyph Web:** keeps backwards-compatible approval via `/web/#mcp-connect=<id>`.
3. **Confirm on a signed-in device:** entering `@handle` pushes the matching verification code to any signed-in Glyph desktop or mobile app.

Once approved, the consent page redirects to `redirect_uri?code=<code>&state=<state>&iss=https://api.glyph.my`.

### 3. Token exchange and refresh (`POST /oauth/token`)

```text
POST https://api.glyph.my/oauth/token
Content-Type: application/x-www-form-urlencoded

grant_type=authorization_code
&code=<code>
&redirect_uri=<redirect_uri>
&client_id=<client_id>
&code_verifier=<code_verifier>
```

Response:

```json
{
  "access_token": "<opaque_token>",
  "token_type": "Bearer",
  "expires_in": 2592000,
  "refresh_token": "<opaque_refresh_token>",
  "scope": "identity"
}
```

Refreshing with `grant_type=refresh_token` rotates the refresh token and consumes the old one immediately.

### 4. Identity claims (`GET /oauth/userinfo`)

With `Authorization: Bearer <access_token>` (requiring the `identity` scope):

```json
{
  "sub": "<pairwise SHA-256 of client_id and internal user_id>",
  "preferred_username": "alice",
  "name": "@alice",
  "picture": "https://api.glyph.my/v1/profiles/alice/images/<sha>",
  "created_at": 1755000000000,
  "scope": "identity"
}
```

* `sub` is pairwise per `client_id`, so two apps cannot correlate users.
* `sub` stays unchanged even when the user renames their `@handle`.

### 5. Revocation (`POST /oauth/revoke`)

Send `token=<access_or_refresh_token>` as `application/x-www-form-urlencoded` (RFC 7009). Always answers HTTP 200 and revokes the full session grant and all associated tokens. Users can also revoke any grant at any time on **[id.glyph.my](https://id.glyph.my)**.

## Scopes and token lifetimes

| Scope | Title | Unlocks |
| --- | --- | --- |
| `identity` | Your Glyph ID | `GET /oauth/userinfo` |
| `mcp` | AI assistants | `POST /mcp` (governed by the user's MCP permissions) |

| Token / artifact | Lifetime |
| --- | --- |
| Access token | 30 days |
| Refresh token | 365 days (rotated on each use) |
| Authorization code | 5 minutes (single-use) |
| Pending consent request | 10 minutes |
