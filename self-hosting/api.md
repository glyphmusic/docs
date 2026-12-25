---
description: HTTP endpoints for Glyph clients and tools, including account lookup, self-service deletion and owner-only account deletion.
---

# API reference

App clients use `/v1`. The [account administration API](#account-administration)
uses `/admin/v1` and separate credentials. App request and response types come from the shared
[`glyph-protocol`](https://github.com/glyphmusic/apps/tree/main/crates/glyph-protocol)
crate. Errors are JSON `ApiError` objects with a `code`.

## Headers

| Header | When |
| --- | --- |
| `x-glyph-install-id` | always; an anonymous id per installation, used for rate limits |
| `Authorization: Bearer <access token>` | signed in |
| `X-Glyph-Server-Authorization: Bearer <token>` | on a [private server](limits.md#private-server) |

Rate-limited answers are HTTP 429 with `retry_after_s` and `Retry-After`.
When the server configures `min_app_version`, older Glyph apps (identified by
their `User-Agent`) receive HTTP 426 with code `app_outdated` on API routes;
`/v1/health`, site pages and `/web` stay open.

## Who may call what

Guests can use search, lookups, lyrics, covers and the other music routes unless
the server [requires accounts](accounts.md#only-signed-in-users).
`/v1/download*`, YouTube audio (`/v1/audio/youtube/*`) and video
(`/v1/video/resolve`, `/v1/video/youtube/*`) always need a signed-in account,
else HTTP 401 `account_required`.

## Music

| Method | Path | Does |
| --- | --- | --- |
| GET | `/v1/health` | version, protocol, `min_app_version`, active sources, `accounts`, `account_required`, `server_auth_required`, `capabilities` (feature names such as `jam`, `mcp_relay`, `youtube_audio`, `youtube_account_required`, `ratings`, `pair_keys`, `e2e_sync`, `wrong_song`, `video`, `taste`, `taste_engine`, `spatial`) |
| GET | `/v1/search?q=` | NDJSON stream of `results`, `provider_error` and `done` events |
| GET | `/v1/search/playlists?q=` | Search public Deezer playlists with 3 to 100 characters. Returns up to 25 matches within the server track limit, or an empty list when Deezer is disabled. |
| POST | `/v1/search/pick` | `SearchPickRequest` (`query`, `track`, `listened_ms`, `duration_ms`, `skipped`): records an anonymous search pick to improve ranking; answer `{ "recorded" }` |
| POST | `/v1/resolve` | `ResolveRequest` → playback source (`?direct=1` returns direct provider URLs without proxying) |
| GET | `/v1/audio/:provider/:id` | audio stream with byte ranges; `?quality=low\|standard\|high`. YouTube: signed in |
| POST | `/v1/download` | track → download reference, or `null` if not allowed; signed in |
| GET | `/v1/download/:provider/:id` | download stream; signed in |
| GET | `/v1/lyrics?title=&artist=&album=&duration=` | lyrics from LRCLIB; duration in seconds |
| GET | `/v1/similar?artist=&title=` | similar songs (Last.fm) |
| GET | `/v1/artist?name=` | whole artist page (bio, photo, banner, top songs, discography, similar artists), cached 14 days |
| POST | `/v1/artist/follow` | follow or unfollow an artist (`name`, `on`), signed in; the answer carries `glyph_fans`, the artist's Glyph follower count |
| POST | `/v1/artist/follows` | sync the whole followed-artist list of the signed-in account |
| POST | `/v1/artists/meta` | `{ names }`: verified pictures and badges for artist cards in one batch |
| GET | `/v1/chart` | public popular tracks chart |
| POST | `/v1/community/playlist-check` | `{ keys, vote? }`: ratings of playlist check findings. 1 to 100 keys; a vote (`-1`, `0`, `1`) rates one key and needs an account |
| GET | `/v1/community/charts?limit=` | most saved and most played songs across Glyph listeners, 1 to 50 and 20 by default (`most_liked`, `most_played`) |
| POST | `/v1/community/like` | `{ track, on }`: count or uncount a song for this listener in the community charts |
| POST | `/v1/community/likes` | `{ tracks }` (300 at most): sync the whole liked list of this listener; answer `{ "count" }` |
| POST | `/v1/community/play` | `{ track }`: count one play for this listener (capped per day) |
| POST | `/v1/community/clear` | clears this listener's community chart counts (opt out) |
| POST | `/v1/import/spotify` | `{url, offset}` of a public Spotify, Apple Music, Deezer or YouTube playlist, a SoundCloud link (set, likes, tracks, song) or a Last.fm profile. The first page has the list's own picture in `cover`, if there is one |
| POST | `/v1/cover` | track → `{ url, album }` (cover URL from allowed image hosts plus cached album name) |
| POST | `/v1/cover/img?size=low\|medium\|high` | track → the cover as a JPEG (200, 512 or 1000 px). The server downloads the big picture once, makes all three sizes and keeps them cached; album in `x-glyph-album` |
| POST | `/v1/youtube/hint` | share a found YouTube video id for a song, so other apps find it faster (`youtube_hints`) |
| POST | `/v1/spatial/check` | `{ items: [{ track, video? }] }`: which of these songs have a real surround version. The server answers from its cache and checks the rest itself (yt-dlp, at most 8 items), one `fact` per song in the same order (`spatial`) |
| POST | `/v1/versions/resolve` | `{ track }`: official slowed, super slowed, ultra slowed and sped up versions, found once for everyone and cached (`versions`, `cached`) |
| POST | `/v1/versions/pick` | `{ base, version, label, kind }`: what listeners pick ranks first (`ok`, `versions`) |
| POST | `/v1/tracks/artists` | a JSON array of 1 to 8 Deezer track ids → the artist credits of each |
| POST | `/v1/tracks/availability` | `{ tracks: [{ key, title, artist }] }`: which songs are marked unavailable globally; answer `{ unavailable: [key] }` |
| POST | `/v1/tracks/unavailable` | `{ track, unavailable, reason? }`: mark a song unavailable or playable again; answer with the resulting state |
| POST | `/v1/match/alternatives` | other versions of a song, ranked, with streamable audio URLs (`wrong_song`) |
| POST | `/v1/match/report` | report the right version; the shared match only changes once enough listeners agree (`wrong_song`) |
| GET | `/v1/video/search` | music videos for a song (`video`) |
| GET | `/v1/video/resolve` | a video stream in a chosen quality, 720p by default (`video`) |
| GET | `/v1/video/youtube/:id` | the video stream itself, with byte ranges (`video`) |
| POST | `/v1/taste/tags` | genre, mood and era tags for artists (`taste`) |
| POST | `/v1/taste/collab` | artists that similar listeners like (`taste`) |
| POST | `/v1/taste/theme` | `{ theme, query?, hide_explicit?, taste? }`: shared cached songs for a mood or genre, plus an optional taste mix (`taste`) |
| GET | `/v1/taste/onboarding` | starter artists for the taste picker (`taste`) |
| POST | `/v1/taste/recommend` | recommendations, Daily Mixes and radio from taste signals (`taste_engine`) |
| GET | `/v1/covers/:hash` | a cached cover picture |
| GET | `/v1/access` | answers `{ "ok": true }` when the [private server](limits.md#private-server) token is right |

A search result keeps its `source` and `id`. If another source finds the same
song later, the track is sent again with more ids; replace it by
(`source`, `id`).

## Plugins and services

| Method | Path | Does |
| --- | --- | --- |
| GET | `/v1/plugins/downloads` | how many synced accounts installed each plugin (public, needs accounts) |
| GET | `/v1/plugins/campaigns` | official Glyph plugins that apps install automatically between two dates (public) |
| GET | `/v1/services` | the Glyph products and services with their addresses (public) |
| GET | `/v1/supporters/stats` | public hosting numbers: the monthly goal and support received |

## Docs

Every server shows these docs (from [glyphmusic/docs](https://github.com/glyphmusic/docs)
on GitHub). On a `docs.` host the paths have no `/docs` prefix
(`https://docs.glyph.my/mcp`).

| Method | Path | Does |
| --- | --- | --- |
| GET | `/docs/<page>` | a docs page as HTML |
| GET | `/docs/<page>.md` | the same page as Markdown |
| GET | `/docs/llms.txt`, `/docs/llms-full.txt` | every page with its description, all pages in one file |
| GET | `/docs/search.json` | the index the search box uses |
| POST | `/docs/mcp` | MCP server (Streamable HTTP, JSON answers, no sign-in) with the tools `search_docs`, `read_doc` and `list_docs`; see [Ask an AI](../getting-started/ask-an-ai.md) |

## Sharing

| Method | Path | Does |
| --- | --- | --- |
| POST | `/v1/share` | signed in: create a short link |
| PUT | `/v1/share/match?with=<handle>&score=<0..100>` | signed in: store a Taste Match picture (the request body) and get a short `/m/<id>` link; sharing again with the same person replaces the picture and keeps the link |
| GET | `/m/:id`, `/m/:id/image` | the Taste Match page and its picture |
| POST | `/v1/playlists/saves` | `{ keys, on? }`: how many listeners saved each public playlist (up to 50 keys). With `on`, save or unsave one. Signed in, except when only reading Deezer playlists |
| GET / DELETE | `/v1/share/:id` | read; the owner can delete |
| GET | `/p/:id` | short link: redirects browsers to `/web/p/:id` when the web player is served; bots and servers without `/web` receive the preview page |
| GET | `/p/:id/listen/:n`, `/p/:id/cover` | where song `n` plays, and the playlist picture |
| GET | `/p/:id/audio/:n` | direct audio stream for song `n` of a shared link (also accepts a filename or extension like `/audio/3.m4a`); no listener account needed. Songs that only play from YouTube are not served this way |
| GET | `/embed/p/:id`, `/oembed?url=` | embeddable player for a shared link and its oEmbed data |

## Accounts and sync

| Method | Path | Does |
| --- | --- | --- |
| POST | `/v1/account/login/start`, `/v1/account/login/poll` | browser sign-in and pairing codes for apps |
| POST | `/v1/account/login/approve` | a signed-in device approves a pairing code (and gets the new device's key-exchange message) |
| POST | `/v1/account/token/refresh` | new access token |
| various | `/v1/account/password*`, `/v1/account/passkey/*`, `/v1/account/recover`, `/v1/account/recovery_code`, `/v1/account/link/*`, `/v1/account/login/*` | password, passkey and recovery-code sign-in used by the apps and the sign-in page (`/account/login/:id`) |
| GET | `/v1/account/handle/:h` | is a handle free |
| GET / PATCH | `/v1/account` | read the signed-in account or change its handle |
| DELETE | `/v1/account` | permanently delete the signed-in account. Send `{"confirm_handle":"alice"}` for `@alice`. Success returns HTTP 200 and `{}`. |
| GET | `/v1/account/storage` | account storage usage and limit in bytes |
| DELETE | `/v1/account/data` | `{ "app": "music" \| "browser" \| "all", "confirm_handle" }`: delete that app's synced data and keep the account |
| GET / DELETE | `/v1/account/services`, `/v1/account/services/:id` | services signed in with this account; remove one |
| POST | `/v1/account/redeem` | signed in: redeem a supporter code |
| POST | `/v1/devices/self/signout`, `/v1/devices/all/signout` | sign out this device, or every device |
| PUT / GET / DELETE | `/v1/sync/covers/:name` | the account's own playlist pictures; counts toward account storage |
| GET / PATCH / DELETE | `/v1/devices`, `/v1/devices/:id` | list, rename, remove devices |
| GET / POST | `/v1/devices/playback/*` | Connect: list online devices, report state, poll and send playback commands |
| POST | `/v1/sync/push` | send changed items |
| GET | `/v1/sync/pull?since=&limit=` | items newer than a revision |
| GET | `/v1/sync/export` | all items as JSON (end-to-end encrypted items stay encrypted) |
| PUT / GET / DELETE | `/v1/sync/backgrounds/:name` | the account's background pictures; `name` is the first 16 hex characters of the picture's SHA-256 plus `.png`, `.jpg` or `.webp`; at most 4 MB; counts toward account storage |
| GET | `/v1/plugins/sync` | synced plugins of the account, with installs and removals waiting for a device |
| PUT / DELETE | `/v1/plugins/sync/:id` | add or change a synced plugin (all devices or chosen ones); delete marks it removed so other devices uninstall it |
| POST | `/v1/plugins/sync/:id/ack` | this device has applied the entry |
| PUT / GET / DELETE | `/v1/sync/plugins/:sha256` | packed `.zip` of an own or AI-made plugin; at most 8 MB; counts toward account storage |
| GET / PATCH | `/v1/profile` | own profile settings (public flag, section order, visible playlists, `links` and `color`) |
| GET | `/v1/profiles/:handle` | profile by handle, including `badges` and `badge_info`. Guests get 404 for private profiles and profiles whose owner has blocked anyone. |
| PUT / DELETE | `/v1/profiles/:handle/block` | block or unblock an account (signed in) |
| PUT / DELETE | `/v1/profile/avatar`, `/v1/profile/banner` | upload (the picture as the request body) or remove your picture or banner |
| PUT | `/v1/profile/recent`, `/v1/profile/top` | recently played and top songs; public lists and Taste Match have their own switches |
| GET | `/v1/profile/activity` | who followed you, and when you and they first followed each other |
| POST | `/v1/profile/discover` | up to 20 `{ artist, title? }` chart rows → public profiles that like them |
| GET | `/v1/badges` | the server's badge list (public) |
| GET | `/v1/badges/:sha256` | a badge picture or avatar frame (public, cached for a year) |
| GET | `/v1/profiles/:handle/playlists/:id` | songs and owner avatar for a playlist shown on a visible profile. Only signed-in viewers receive collaborator details in `members` and song credits in `added_by`. |
| PUT / DELETE | `/v1/profiles/:handle/follow` | follow or unfollow a profile (signed in); when the person has `follow_requests` on, `PUT` only asks (`requested: true`) and `DELETE` also takes an open request back |
| GET | `/v1/profile/requests` | open follow requests: `incoming` (who asked me) and `sent` (whom I asked), each `{ handle, avatar, at }` |
| PUT / DELETE | `/v1/profile/requests/:handle` | accept or decline one incoming follow request |
| PUT | `/v1/profile/now` | the song playing now; shown on the profile only while `show_now` is on |
| PUT | `/v1/profile/artists` | top artists for the profile; shown only while `show_artists` is on |
| GET | `/v1/playlists/search?q=` | search public profile handles. Signed-in viewers also get matching playlists. The query accepts 1 to 100 characters. |
| GET | `/v1/collab` | shared playlists you are a member of, direct invites for you, and your own shared playlists with their pending invites; signed in |
| GET | `/v1/collab/:handle/:id` | a shared playlist with its songs, who added each song and its people (owner or member, else 404) |
| POST | `/v1/collab/:handle/:id/edit` | `{ add?: Track[], remove?: string[], name?: string, order?: string[] }`: a member adds, removes or reorders songs or renames the playlist (`order` lists every song id) (`409 not_ready` while the owner's device has not shared the playlist yet) |
| POST / DELETE | `/v1/collab/:handle/:id/invite` | owner: `{ handle? }` invites one person, or with no handle returns the open invite link `{ code, url }`; `DELETE` closes the link |
| DELETE | `/v1/collab/:handle/:id/members/:member` | the owner removes a member, or a member leaves (their own handle) |
| GET / POST / DELETE | `/v1/collab/invites/:code` | look at, accept or decline (the owner can also revoke) an invite |
| GET | `/i/:code` | invite page; opens `glyph://invite/:code` in the app |
| GET | `/v1/favicon?host=` | a linked site's small icon (64 px WebP, kept a week); signed in, so viewers never load the site |
| GET | `/v1/profiles/:handle/images/:sha256` | stored profile or playlist image (accessible for `<img>` tags without auth) |
| GET / POST / PUT / PATCH / DELETE | `/v1/mcp/*`, `/mcp` | server-relay MCP endpoint, OAuth pairing, long-polling (`/v1/mcp/pull`, `/v1/mcp/result`), session management and the saved access per area (`/v1/mcp/access`) |

## Account administration

These endpoints require a server with [accounts enabled](accounts.md#turn-them-on).
Use HTTPS. To authenticate as the server owner, send the admin password
in the JSON field `password` to `POST /admin/v1/login`. Use the returned `access_token`
as `Authorization: Bearer <access_token>` on subsequent requests.
Only the server owner can delete another account. A Glyph ID with dashboard
access cannot perform that operation.

| Method | Path | Result |
| --- | --- | --- |
| GET | `/admin/v1/accounts?q=ali&limit=100&offset=0` | An `accounts` array, `total`, `limit` and `offset`. Omit `q` to search all handles. Page size is 1 to 500. |
| GET | `/admin/v1/accounts/{handle}` | Account ID, handle, storage, devices, `followers`, `following`, badges and admin, ban and companion status. |
| POST | `/admin/v1/accounts/{handle}/badges` | `{ "badges": [...], "all": true }` sets the badges an admin gave. Without `all`, badges that are not built in stay as they were. |
| GET | `/admin/v1/badges` | The badge list: `id`, `name` and `desc` by language, `icon` and `frame` URLs, `builtin`, `order`. |
| PUT | `/admin/v1/badges/{id}` | `{ "name": {"en": "DJ"}, "desc": {...}, "color": "#rrggbb", "order": 120 }` adds or changes a badge. A new one needs `name.en`. |
| POST | `/admin/v1/badges/{id}/delete` | Removes a badge that is not built in. |
| PUT | `/admin/v1/badges/{id}/icon` or `/frame` | `{ "image": "<base64>" }` sets the picture or avatar frame (PNG, JPEG, WebP or GIF, up to 2 MB, stored as WebP); `{ "image": null }` removes it. |
| DELETE | `/admin/v1/accounts/{handle}` | Permanently delete the confirmed account and its [associated data](accounts.md#delete-an-account). |

Other owner routes, all behind the same login. The [CLI](cli.md) uses them.

| Path | Does |
| --- | --- |
| `/admin/v1/bans`, `/bans/remove` | [bans](cli.md#bans) |
| `/admin/v1/grace`, `/grace/remove` | [grace](cli.md#grace-no-automatic-limits-for-testers-and-agents) |
| `/admin/v1/announcements`, `/announcements/remove` | messages every app shows as a dialog; needs a status service (`status.<your domain>`) and its token as `STATUS_ADMIN_TOKEN` |
| `/admin/v1/links` | [short links and the links in the apps](cli.md#links-change-them-without-a-deploy) |
| `/admin/v1/blocks`, `/blocks/clear` | running automatic blocks |
| `/admin/v1/limits`, `/keys`, `/keys/test`, `/account-defaults` | live settings and API keys |
| `/admin/v1/stats`, `/history`, `/jams`, `/logs`, `/me` | numbers, charts, running Jams, log lines |
| `/admin/v1/cache/stats`, `/cache/clear` | the cache |
| `/admin/v1/update/*`, `/companion/*`, `/app-releases` | updates, companion status and app versions |
| `/admin/v1/accounts/{handle}` (`PUT`), `.../revoke`, `.../admin`, `.../companion`, `.../profile/reset` | device limit, sign-out, admin role, companion block, profile pictures |
| `/admin/v1/supporters`, `/supporters/goal` | supporter ledger and monthly goal |

### Confirm the account ID

First read `GET /admin/v1/accounts/alice` and verify the returned `id` and
`handle`. To preview the deletion in a terminal, use
`glyph accounts delete alice --dry-run`. The preview uses a lookup only.
**The HTTP DELETE request takes effect immediately.**

Send the following JSON to `DELETE /admin/v1/accounts/alice` with
`Content-Type: application/json`. Replace `u_example` with the ID you
verified. The server requires `confirm_handle`. Including the optional
`expected_id` prevents deletion if the handle now belongs to another account.

```json
{"confirm_handle":"alice","expected_id":"u_example"}
```

On success the server responds with HTTP 200.

```json
{"id":"u_example","handle":"alice","deleted":true}
```

| HTTP status | What to check |
| --- | --- |
| 400 | Supply a JSON body with a matching `confirm_handle`. |
| 401 | The access token is missing, invalid or expired. |
| 403 `owner_only` | Use an owner session authenticated with the admin password. |
| 404 | Check the handle, server version and whether the admin API is enabled. |
| 409 `account_changed` | Stop and verify the account again. Keep the ID check in place. |
| 501 `not_supported` | The server has no account backend. |

## Jam

All signed in. The host's app owns the queue and playback; the server only
relays (see [Jam](../using-glyph/jam.md)).

| Method | Path | Does |
| --- | --- | --- |
| POST | `/v1/jam` | start a jam (ends the host's older one) |
| GET / DELETE | `/v1/jam/:code?rev=` | state, waits up to 15 s for a newer revision; the host ends it |
| GET | `/v1/jam/:code/time` | server clock (clock sync) |
| POST | `/v1/jam/:code/join`, `/v1/jam/:code/leave` | join (the state, or `202` waiting for the host), leave |
| POST | `/v1/jam/:code/op` | a member's request: add, vote, remove, control |
| GET | `/v1/jam/:code/ops` | host: waiting requests (waits up to 15 s; `?wait=0` answers at once) |
| GET | `/v1/jam/:code/live` | WebSocket: the server pushes new states, requests for the host and whether the host is online |
| POST | `/v1/jam/:code/state` | host: publish what plays and the queue |
| POST | `/v1/jam/:code/now` | host: publish only the position (seeks, heartbeat); a few hundred bytes |
| POST | `/v1/jam/:code/kick` | host: remove a member (banned by account) |
| POST | `/v1/jam/:code/admit` | host: let someone in who is waiting, or not |
| POST | `/v1/jam/:code/claim` | member: take over after the host was gone for 2 minutes |
| GET | `/jam/:code` | invite page (no sign-in); opens `glyph://jam/:code` |

`/live` runs on the Cloudflare Worker only (Durable Object `JAM_ROOM`, created
on deploy). It stays within the free plan: at most 70,000 pushes and
connections per UTC day; after that the apps get one `fallback` message and
ask with the requests above until the next day. Other servers answer
`404 jam_push_off`, and the apps ask the same way.

### Sync items

Everything that syncs is an item `(kind, key) → value`. The newer `updated_at`
wins; deletions are tombstones.

```json
{ "kind": "liked", "key": "audius:Abc12", "value": { "title": "..." },
  "updated_at": 1760700000000, "deleted": false, "rev": 412 }
```

| kind | key |
| --- | --- |
| `liked`, `download` | track key |
| `playlist` | playlist id |
| `followed`, `hidden` | artist name, lowercase |
| `album` | `title\|artist`, lowercase |
| `search` | track key or `artist:name` |
| `setting` | settings section |

A push takes at most 500 items and 2 MB. A pull with a revision older than 180
days answers `{reset: true}`; the client then pulls everything again.

### What the server trusts

The app is open source, so the server treats every request body as a claim
made by whoever sent it:

* `/v1/resolve`, `/v1/download` and shared playlists may name a provider id
  (`source`/`id`, `external_ids`). The requesting client gets an answer built
  on it, but the shared resolver cache keeps only matches the server's own
  provider search made, without covers, links or ids the client supplied.
* `/v1/youtube/hint` looks the song up in the server's catalog (Deezer) and
  checks the video against that, not against the client's title or length:
  title, the artist's own channel and a length within six seconds must fit.
  An artist's "- Topic" upload replaces any other one.
* `/v1/cover` answers only covers from known image hosts.
* Malformed ids, links outside known music sites and overlong texts are
  dropped before any lookup (`glyph_protocol::trust`). The apps apply the
  same rules to what other people send them (Jam, shared playlists, public
  profiles).

## Error responses and error codes

For YouTube audio and video, a disabled companion or a companion refusing
the Worker results in HTTP 503. Clients can try playback locally. Refreshing
the same link will not restore the companion. See [Playback recovery](companion.md#playback-recovery).

Every non-2xx JSON response returns `{ "code": "<slug>", "error_code": "GX-AREA-NNN", "message": "..." }` (plus optional `retry_after_s`). Internal companion and OAuth error responses include `"code": "GX-AREA-NNN"`.

* Full directory: [Error codes](../help/error-codes.md)
* Machine-readable JSON catalog: [errors.glyph.my/errors.json](https://errors.glyph.my/errors.json)
* Agent MCP server: `https://errors.glyph.my/mcp` (or `/errors/mcp` on your own server)
