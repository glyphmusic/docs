---
description: Which sources a server offers, which keys they need and their quotas.
---

# Sources and API keys

The server holds the API keys, so the apps never see them. Sources without a key
are switched off; `GET /v1/health` lists the active ones.

| Source | Needs | Key name |
| --- | --- | --- |
| Audius, Internet Archive, Deezer, LRCLIB | nothing | none |
| YouTube search and audio | yt-dlp/r-dlp (native) or the [companion](companion.md) (Cloudflare) | `YTDLP_PATH` (native); `YTDLP_SERVICE_URL`, `YTDLP_SERVICE_TOKEN` (Worker), optional [`GLYPH_WARP_PROXY`](companion.md#optional-cloudflare-one-proxy) (companion) |
| YouTube playlist import | API key | `YOUTUBE_API_KEY` |
| Jamendo | client id | `JAMENDO_CLIENT_ID` |
| SoundCloud | client credentials (search, and SoundCloud links for *Transfer music*) | `SOUNDCLOUD_CLIENT_ID`, `SOUNDCLOUD_CLIENT_SECRET` |
| Spotify (metadata only) | client credentials | `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET` |
| Last.fm | API key | `LASTFM_API_KEY` |

## Set keys

{% tabs %}
{% tab title="Native" %}
```bash
glyph config set lastfm_api_key   # asks without echo
```
Restart the native server after editing `server.toml`. In scripts, pipe a
single line to keep the value out of your command history.

```bash
printf '%s\n' "$LASTFM_API_KEY" | glyph config set keys.lastfm_api_key --stdin --json
glyph config get keys.lastfm_api_key --json
```

Local output shows whether the key is set. Environment variables take
precedence over the file.
{% endtab %}

{% tab title="Cloudflare" %}
```bash
glyph cloudflare secret LASTFM_API_KEY
```
{% endtab %}

{% tab title="Running native server" %}
Use the full key name to set a value and the provider name to test it.

```bash
glyph login https://api.example.com
glyph keys set lastfm_api_key
glyph keys test lastfm --json
```
{% endtab %}
{% endtabs %}

The [CLI reference](cli.md#remote-commands) lists the key names. A remote
key listing can show the last four characters of a key. A source that
fails or runs out of quota is skipped for 10 minutes.

## Quotas

* **YouTube search** uses YouTube's web search, with yt-dlp as the fallback: no
  key, no quota. Only ids, titles, channels, durations and thumbnails are read.
* **YouTube Data API** (playlist import only): 10,000 units a day. The server
  stops at `YOUTUBE_DAILY_BUDGET_UNITS` (default 9000), reset at midnight UTC.
* **Spotify** may restrict apps in development mode. Check Spotify's developer
  policy before opening the import to others.

## How a song is resolved

The server looks a song up by ISRC first, then by title, artist and duration
(±3 s). Full-song sources are tried in order, by default Audius, Jamendo,
SoundCloud, YouTube; a Deezer preview is the last resort. With `proxy_audio`
(on by default, always on Cloudflare) audio streams through the server with
byte ranges, so the app can seek and never sees short-lived provider URLs.

Guests get full songs from the other sources first. When none has the song,
they hear it in the official YouTube player: the server streams YouTube audio
to signed-in accounts only. A native server has no accounts, so it streams
none.

## Related error codes

* [`gx-src-005`](../help/error-codes.md#gx-src-005) / [`gx-src-006`](../help/error-codes.md#gx-src-006): Upstream provider unavailable or quota reached
* [`gx-src-008`](../help/error-codes.md#gx-src-008): Invalid or missing provider API key
* [`gx-srv-009`](../help/error-codes.md#gx-srv-009) / [`gx-srv-010`](../help/error-codes.md#gx-srv-010): Server upstream provider unavailable or rate-limited
* [`gx-srv-021`](../help/error-codes.md#gx-srv-021): Audio or video proxy stream failed

See [Error codes: Sources & Resolver](../help/error-codes.md#src-sources-resolver) and [errors.glyph.my/area/src](https://errors.glyph.my/area/src).
