---
description: Optional accounts: what syncs between devices, profiles and listening statistics.
---

# Accounts, sync and stats

An account ([Glyph ID](../glyph-id/README.md)) is optional. One Glyph ID works across Glyph Music, Glyph Web, and [Glyph Browser](../browser/README.md), and you can manage your handle, devices, passkeys, recovery codes, connected OAuth apps, and AI assistants anytime at **[id.glyph.my](https://id.glyph.my)**. With an account, your liked songs, playlists, artists, albums, searches, downloads list, settings, and Glyph Browser bookmarks stay in sync across your devices.

* Sign in under **Settings › Account** (or `glyph://settings/id` in Glyph Browser) with a password, a passkey, or a pairing code approved from a device that is already signed in or at **[id.glyph.my](https://id.glyph.my)**. On a server other than the official one
  you sign in in the app; that server's own sign-in page opens only after a
  warning, because a modified server could read your password there.
* If **id.glyph.my** is already signed in when you connect a new device,
  continue with that account or choose a different one.
* Your library, settings and API keys sync **end-to-end encrypted**: only your
  devices can read them. Your password opens them on a new device; a pairing
  code, or on the official server your other devices, hand the key over without
  anything to type.
* While your account has **no password**, the server keeps the key, so a lost
  device never loses your library, and the server could read it. Set a password
  to change that.
* How many devices may be signed in is decided by the server owner.
* Listening history, recommendations and stats belong to the account too. If
  you used Glyph without an account first and no other account has been on this
  device before, signing in merges that data automatically; if another account
  was already used on this device, it asks whether to **merge** it into the
  account or use only the account's data. The local data stays on the computer
  either way.
* **Sign out** switches back to the library you had without an account.
  Nothing is deleted: downloads and the account's data are still there when
  you sign in again.
* Playlists can also stay [only on one computer](library-and-queue.md#playlists).

The server stores your handle, a password hash computed on your device, passkey
public keys, device names and the synced items, encrypted (playlists you show on
your profile stay readable, because the server shows them). No IP addresses.

## What the server can see

**Settings › Server › Transparency** (the Server page shows with **Advanced** on)
lists, for the server you use, what its
operator can see: your library (encrypted or not), API keys, what you search
and play, your profile, control between your devices, Jam, AI assistant
requests and technical data such as your IP address. Glyph works this out from
what it sends, not from what the server says about itself.

The same page lists notices. Glyph warns at once when a server does something
that only makes sense to read your data, for example handing out a sign-in salt
that would reveal a key, changing encrypted entries or replacing your library's
key.

## Profile

You can add a photo and a banner and choose which playlists and recently played
songs others see. Profiles are only visible to signed-in users, and private by
default.

Your profile can also show a *Listening now* card (the song you play right
now) and your top artists. Each has its own switch under **Settings › Account › Profile**,
and you can move every section up or down. Other people see your section order.
A *Top songs* card shows your most played songs; it has its own switch under
**Settings › Account › Profile**, too.

People can follow each other from a profile, and a profile shows followers and
following. People who follow each other are friends; on someone else's profile
you see which of your friends are friends with them too (*Mutual friends*).
Turn on **Follow requests** under **Settings › Account › Profile** to decide who
may follow you: new followers then only ask, and you accept or decline them in
your notifications or under **Settings › Account › Requests**. That page also
lists the requests you sent, so you can take them back. Turning it off again accepts everyone who is
still waiting. Admins can award **Glyph team**, **plugin maker**, **supporter** and
**Bugcatcher** badges. Bugcatcher recognizes people who find and report bugs
in Glyph. A small ladybug also appears on their profile picture. Accounts made
before 16 December 2026 get the **early user** badge automatically.

## Choose what syncs

On the device you want to customize, turn on **Advanced** and open
**Settings › Account › Devices › Synced with your account**. Turn a group
off to keep this device's own settings. For example, switch off **Background
picture** to keep a different picture, blur, darkening and text contrast
while still syncing your colour theme.

You can also choose **Colours and look**, **Equalizer**, **Sound and quality**,
**Playback and lists**, **Sources**, **Language**, **Stats, taste and sharing**
and **Updates and other apps** separately.

## Listening stats

On by default (**Settings › Playback › Content**). Glyph counts
listening time, plays and skips and shows your top artists and songs per month,
year or all time, plus when you listen. Signed in, all your devices add up.
Turning stats off deletes them. The choice syncs by default. If an older
account had statistics disabled, signing in after the 0.19.9 update may
reenable them once. You can turn them off again.

### Private listening

Choose **Search privately** in the search list or **Private listening** in
the player's more menu or **Settings › Playback › Content**. Pick **Next song**,
**30 minutes**, **1 hour** or **3 hours**. Private activity stays out of search
history, recently played, statistics, Taste and community charts. Choose
**Stop private listening** to finish early. Restarting Glyph also ends the
session. It applies only to this device.

### Your year in Glyph

With statistics enabled, turn on **Advanced** and open the statistics page.
The recap for this year and last year shows listening time, favourite hours,
days and months, top artists and songs. Save the top songs as a playlist or
share them as a link.

## Delete your account

Open **Settings › Account › Security › Delete account** and confirm your
`@handle`. Deletion is permanent across Glyph Music and Glyph Browser.
It removes synced data, your profile, incoming and outgoing follows and
artist follows. Local libraries remain on your devices. See
[Export and delete](../privacy.md#export-and-delete) for what happens to
your handle and the rest of your data.

More fixes: [Accounts and sync problems](../help/accounts-and-sync.md).
