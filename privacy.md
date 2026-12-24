---
description: What Glyph stores, where, and what it never collects.
---

# Privacy

Glyph has no ads, no tracking and no telemetry.

## Without an account

Everything stays on your computer: library, playlists, settings, downloads and
caches. The app sends an anonymous installation id to the server so rate limits
work; it is not tied to you and can be reset.

It also sends a hardware id: a SHA-256 of your computer's or phone's machine
id with a Glyph-only salt. Server operators use it to ban a device that abuses
their server, and the ban survives reinstalling the app. The machine id itself
never leaves your device, and the hash differs from what any other app
derives from it. The server only stores it for signed-in devices and for
bans.

To estimate how many devices use it without signing in, a server marks one of
65,536 anonymous slots with the last time it was used, and drops it after a day.

Your plays and saved songs also count, without your name, towards the
[Glyph charts](using-glyph/accounts.md#glyph-charts). The server keeps a hashed
listener id, not your handle or IP address. Local files never count. The switch
**Count toward Glyph charts** is on the Account page once you are signed in.

## With an account

| Stored on the server | Not stored |
| --- | --- |
| handle | your password |
| password salt and a hash of a key derived on your device | IP addresses |
| passkey public keys, recovery-code hash | user agents |
| device name, platform, Glyph version, first and last seen, approximate country | audio |
| per device, for bans: a salted hash of the IP address last used and the hardware id | |
| synced items: liked songs, playlists and their earlier versions, artists, albums, searches, recently played, play counts, lyrics timing, taste, download list, settings and API keys, **end-to-end encrypted** | |
| playlists you show on your profile, readable (the server shows them) | |
| which songs have a surround version: normalised artist and title plus the YouTube video id, shared with other listeners | |
| profile picture, banner and what you chose to show | |
| your background pictures and synced plugins (with **Sync across devices** on), counted toward your storage | |
| listening statistics, on by default; turning them off deletes them | |

Not synced: downloaded files, the server address and other device-specific
settings, such as shortcuts and your music folders.

**Private listening** (Search privately in the search list, the player's more menu, or
**Settings › Playback › Content**) keeps
the next song, or everything for 30 min, 1 h or 3 h, out of your listening
statistics, taste, recently played, search history and the community charts.
It can also stay on until you turn it off. It works on this device only and ends
when Glyph restarts.

For **Status** and the connection quality bars, the app contacts Glyph's status
service (`status.glyph.my`). When YouTube plays on your device, the bars send an
empty request to YouTube, without cookies.

With [Identify music](using-glyph/identify-music.md), comparing with your own
files stays on your device. If you choose **Shazam**, audio fingerprints go to
Shazam and the matches are looked up in Glyph. Your recording stays on your
device.

Audio analysis for recommendations runs on your device, and only the measured
features are stored there.

To find lyrics, the app also asks LyricsPlus and lrc.red directly with the
song's title, artist, album, length and ISRC (a public song code). Both are run
by other people, not by Glyph.

[Local files](using-glyph/local-files.md) are read on your computer only and
never uploaded. As for any song, their title and artist are used to look up
lyrics, a cover when the file has none, and the song on a device that does not
have the file.

Your devices encrypt the synced items with a key only they hold. While your
account has no password the server keeps that key, so a lost device never
loses the library; the server could then read it. Setting a password replaces
the key with one the server never sees.

**Settings › Server › Transparency** (the Server page shows with **Advanced** on)
shows what the server you use can see:
your library, API keys, what you search and play (the server needs it to
answer), your profile, control between your devices, Jam, AI assistant requests
and technical data such as your IP address. Glyph works this out from what it
sends, never from what the server says about itself, and warns when a server
does something that only makes sense to read your data.

## Taste and song reports

With the [server-powered Taste engine](using-glyph/taste.md#server-or-only-this-device)
on (the default), the app sends taste signals to the server: top and skipped
artists and the last songs of the session. The server keeps a shared map of
which artists go together, with each listener only as a hashed id. Turn it off
under **Settings › Playback › Content** (with **Advanced** on) to keep your taste
on your device.

When you report the right version of a song (**Not the right one?**), the
server stores the vote with a hashed listener id, so one person cannot change a
match alone.

Ratings of playlist check findings stay on your device. Signed in, your rating
also goes to the server with a hashed listener id and opaque hashes of the songs,
never the playlist itself, to order findings for others.

## Profiles

Guests can find and open your public profile unless you have blocked someone.
Private profiles stay hidden from guests. Playlists and recently played songs
appear only when you turn them on under **Settings › Account › Profile**.
Turning *recently played* off deletes it on the server. The song you play right
now (*Listening now*) and your top artists appear on your profile only while
their own switches are on.

With a public profile, **Taste match** not set to *Nobody* and the
server-powered Taste engine on, your device sends a short summary of your taste,
so others can see a match percentage. Your top songs and artists can stay
hidden.

When you add a website link to your profile, the server fetches that site's
small icon, so people who view your profile never contact the site. The icon
request needs you to be signed in.

## Export and delete

* `GET /v1/sync/export` returns all your synced items as JSON.
* **Settings › Account › Security › Delete account** removes your account,
  sign-ins, synced items, profile, uploads, short links and playlist memberships.
  It also removes follow connections in both directions, artist follows, blocks
  between accounts and your contributions to community charts. The handle is held for
  30 days. The library on each device stays. To delete only the synced data
  and keep the account, see
  [Glyph ID](glyph-id/account-management.md#delete-synced-data-and-keep-your-account). The
  [server owner](self-hosting/accounts.md#delete-an-account) can also delete
  an account. Operator bans remain in place.

## Your own server

A server keeps an IP address in the clear only when its operator bans that
address or range by hand.

On a [self-hosted server](self-hosting/overview.md) the operator holds this data.
On the public server that is the Glyph project. On a server other than the
official one, Glyph signs you in in the app; that server's own sign-in page
opens only after a warning, because it could read your password.
