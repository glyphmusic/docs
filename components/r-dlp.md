---
description: Glyph's own fast YouTube audio resolver, written in Rust.
---

# r-dlp

r-dlp turns a YouTube video ID into a direct audio URL. It implements only the
small part of yt-dlp that Glyph needs, so it starts and answers much faster. The
desktop app and the [companion](../self-hosting/companion.md) use it when it is
available and fall back to yt-dlp otherwise.

In Glyph's benchmarks the median resolution time dropped from about 3.1 s to
0.8 s for a fresh process and from 1.1 s to 0.06 s for a warm one. This is
resolver time, not the full time from click to sound.

## Use

```bash
r-dlp dQw4w9WgXcQ               # metadata and audio URL as JSON
r-dlp --get-url dQw4w9WgXcQ     # URL only
r-dlp --verify dQw4w9WgXcQ      # also read 1024 real audio bytes
r-dlp serve                     # persistent JSON-lines mode on stdin/stdout
r-dlp serve --warmup            # prime the connection before the first request
```

### Serve mode

`serve` prints `{"ready":true,"version":"...","capabilities":["audio","video","surround"]}`
at start. Send one `{"id":"<video id>"}` line per request, or
`{"id":"<video id>","kind":"video"}` / `"kind":"surround"`; each answer
carries the same ID and either `url` plus metadata or `error`. A `surround`
answer carries `channels` instead (2 = stereo only), read with one quick
player call. One process handles requests one after another; start several for
parallel work. Closing stdin stops it.

## Formats

r-dlp picks the highest-bitrate direct MP4 audio first, then Vorbis. Opus,
encrypted formats and translated audio tracks are skipped.

## Limits

Not supported: search, playlists, subtitles, downloads, other sites, age-restricted
or signed-in videos, live streams and signature deciphering. Keep yt-dlp
installed as the fallback. A returned URL must be used from the same public IP
and before it expires.

| Variable | Effect |
| --- | --- |
| `RDLP_HTTP1_ONLY=1` | force HTTP/1.1 instead of HTTP/2 |

## Build

```bash
git clone https://github.com/glyphmusic/r-dlp.git
cd r-dlp
cargo build --release --locked
```

Source and releases: [glyphmusic/r-dlp](https://github.com/glyphmusic/r-dlp).

## Related error codes

Every JSON error emitted by `r-dlp serve` carries a `code` field in `GX-RDLP-NNN` format (and CLI stderr appends `(GX-RDLP-NNN)`):

* [`gx-rdlp-001`](../help/error-codes.md#gx-rdlp-001) / [`gx-rdlp-002`](../help/error-codes.md#gx-rdlp-002): Invalid JSON or oversized request frame
* [`gx-rdlp-003`](../help/error-codes.md#gx-rdlp-003) / [`gx-rdlp-004`](../help/error-codes.md#gx-rdlp-004): Invalid YouTube ID/URL or resolution deadline exceeded
* [`gx-rdlp-005`](../help/error-codes.md#gx-rdlp-005) / [`gx-rdlp-006`](../help/error-codes.md#gx-rdlp-006): Video unavailable or live stream unsupported
* [`gx-rdlp-007`](../help/error-codes.md#gx-rdlp-007) / [`gx-rdlp-008`](../help/error-codes.md#gx-rdlp-008): No direct audio or MP4 video stream (triggers `yt-dlp` fallback)
* [`gx-rdlp-010`](../help/error-codes.md#gx-rdlp-010) / [`gx-rdlp-012`](../help/error-codes.md#gx-rdlp-012): Visitor context unavailable or `--verify` media probe failed

See all 15 codes in [Error codes: r-dlp Resolver](../help/error-codes.md#rdlp-r-dlp-resolver) or [errors.glyph.my/area/rdlp](https://errors.glyph.my/area/rdlp).
