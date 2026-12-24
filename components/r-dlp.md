---
description: Glyph's own fast YouTube audio resolver, written in Rust.
---

# r-dlp

r-dlp turns a YouTube video ID into a direct audio URL. It implements only the
small part of yt-dlp that Glyph needs, so it starts and answers much faster. The
desktop app and the [companion](../self-hosting/companion.md) use it when it is
available and can fall back to yt-dlp.

In Glyph's benchmarks the median resolution time dropped from about 3.1 s to
0.8 s for a fresh process and from 1.1 s to 0.06 s for a warm one. This is
resolver time, not the full time from click to sound.

## In the Glyph app

The desktop app does not ship r-dlp. To use it, open **Settings › Playback ›
Sources** (with **Advanced** on), pick **r-dlp** under **YouTube extractor** and
press **Install r-dlp**. Glyph downloads the official release for your system
(Windows x64, macOS, Linux x64 or arm64) and checks its signature and checksum.
**Update r-dlp** appears when there is a newer one. It is used when you are
signed in and YouTube audio is looked up on your computer. Phones and the web
player do not offer it.

## Use

```bash
r-dlp dQw4w9WgXcQ               # metadata and audio URL as JSON
r-dlp --get-url dQw4w9WgXcQ     # URL only
r-dlp --verify dQw4w9WgXcQ      # also read 1024 real audio bytes
r-dlp --surround dQw4w9WgXcQ    # the 5.1 / 7.1 audio stream
r-dlp --video --max-height 720 dQw4w9WgXcQ   # MP4 video and its audio
r-dlp --version
r-dlp serve                     # persistent JSON-lines mode on stdin/stdout
r-dlp serve --warmup            # prime the connection before the first request
```

### Serve mode

`serve` prints this line at start:

```json
{"ready":true,"version":"0.3.4","capabilities":["audio","video","surround","surround_audio","multiplex"]}
```

Send one JSON object per line, at most 4096 bytes:

```json
{"req_id":1,"id":"<video id>","kind":"audio"}
{"cancel":1}
```

| `kind` | Answer |
| --- | --- |
| `audio` (default) | `url` and metadata |
| `video` (optional `max_height`) | MP4 video `url` and its `audio_url` |
| `surround` | `channels` only (2 = stereo), with one quick player call |
| `surround_audio` | the 5.1 / 7.1 stream |

A failed request answers with `error` and `code`. Requests with a `req_id` run
at the same time, their answers repeat the `req_id` and may arrive in any order,
and `cancel` stops one that is still running. Without a `req_id` they are
answered one after another. Closing stdin stops the process, and so does a line
that is too long.

## Formats

For normal audio r-dlp picks the highest-bitrate direct mono or stereo MP4
audio first, then Vorbis. Opus, encrypted formats and translated audio tracks
are skipped. Video is H.264 MP4. The JSON output includes `user_agent`: send it
when you fetch the URL.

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
