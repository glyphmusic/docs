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

## Set up your account

When you create an account in the app, Glyph walks you through three short
steps while the account is being made:

1. Profile picture, banner, **Display name** and profile colour.
2. **Public profile**, top songs and top artists.
3. Which sections show on [Home](home.md).

You can skip it, and your profile then stays private. In the setup of a new
account **Public profile** is already switched on, so switch it off before you
save if you want a private one. Open the setup
again under **Settings › Account › Overview › Set up account**, which is also
where you change your display name.

## Profile

Set up your profile under **Settings › Account › Profile**: profile picture,
banner, profile colour and links (Discord, website, GitHub, X and Instagram).
Guests can find public profiles by handle in **Search › People** or open a
profile link. If you have blocked anyone, guests cannot find or open your
profile. This keeps a blocked person from viewing it by signing out.

With **Public profile** off, guests cannot open your profile. Other signed-in
users still see your picture, banner and handle.

**Profile colour** tints the top of your profile. By default Glyph takes it from
your banner or profile picture. Click it to choose **From banner**, **From
profile picture** or another colour.

You choose what else shows, each with its own switch:

| Section | What others see |
| --- | --- |
| Your playlists | The playlists you pick. |
| Top songs | Your most played songs (**Show top songs**). |
| Listening now | The song you play right now (**Show what I'm listening to**). |
| Top artists | Your top artists (**Show top artists**). |
| Recently played | Your latest songs (**Show recently played**). |

Drag the sections up or down. Other people see your order. **Taste match** has
its own setting, see [Taste Match](taste.md#taste-match).

### Followers and follow requests

People can follow each other from a profile, and a profile shows followers and
following. People who follow each other are friends; on someone else's profile
you see which of your friends are friends with them too (*Mutual friends*).

Turn on **Follow requests** under **Settings › Account › Profile** to decide who
may follow you. New followers then only ask. Accept or decline them in your
[notifications](notifications.md) or under **Settings › Account › Requests**,
which also lists the requests you sent so you can withdraw them. Turning it off
accepts everyone who is still waiting.

### Block someone

Open their profile or their menu and choose **Block**. You no longer see each
other's profiles or invite each other to playlists, and you both stop following
each other. Unblock under **Settings › Account › Profile › Blocked accounts**.

### Badges

| Badge | Who has it |
| --- | --- |
| Glyph team, plugin maker | Given by admins. |
| Bugcatcher | People who find and report bugs. A small ladybug also shows on their profile picture. |
| Supporter | People who support Glyph. |
| Early user | Accounts made before 16 December 2026, automatically. |

Admins can add further badges.

### Supporter code

If you support Glyph with a donation or through GitHub Sponsors, you get a
one-time code. Enter it under **Settings › Account › Overview › Supporter code**
and click **Redeem** to get a crown on your picture and the supporter badge.
**Get supporter code** there is for GitHub Sponsors; donations send the code by
email. The crown grows with the total you have given:

| Crown | From |
| --- | --- |
| Bronze | any donation |
| Silver | 15 EUR |
| Gold | 30 EUR |
| Glyph | 50 EUR, or a monthly membership |

### Glyph charts

Your plays and saved songs count, without your name, towards the
[Glyph charts](home.md) such as **Most played on Glyph**. To stop, turn off
**Settings › Account › Overview › Count toward Glyph charts**; your earlier
counts are then removed. Private listening never counts.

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
The share button next to a chart or top list makes a picture of it to save, copy
or share.
Turning stats off deletes them. The choice syncs by default.

If you were in [Jams](jam.md), statistics also show **Jam friends**: how long you
listened together and with whom.

### Private listening

Choose **Search privately** in the search list or **Private listening** in
the player's more menu or **Settings › Playback › Content**. Pick **Next song**,
**30 min**, **1 hour**, **3 hours** or **Until I turn it off**. Private activity stays out of search
history, recently played, statistics, Taste and community charts. Choose
**Stop private listening** to finish early. Restarting Glyph also ends the
session. It applies only to this device.

### Your year in Glyph

With statistics enabled, turn on **Advanced** and open the statistics page.
The recap for this year and last year shows listening time, favourite hours,
days and months, top artists and songs. Save the top songs as a playlist or
share them as a link.

## Delete your account

Open **Settings › Account › Security › Delete account**. **Delete in browser**
opens a page where you confirm your `@handle`. Deletion is permanent across Glyph Music and Glyph Browser.
It removes synced data, your profile, incoming and outgoing follows and
artist follows. Local libraries remain on your devices. See
[Export and delete](../privacy.md#export-and-delete) for what happens to
your handle and the rest of your data.

More fixes: [Accounts and sync problems](../help/accounts-and-sync.md).
