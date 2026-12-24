---
description: Send songs, playlists, settings and equalizer curves to others.
---

# Sharing

## Songs, artists and playlists

Right-click and choose **Share**.

| You are | You get |
| --- | --- |
| signed in | a short `glyph.my/p/...` link with a preview card that opens in the web player and can also open in Glyph |
| not signed in, or *Glyph links when sharing* off | the song's own link on its platform; playlists as a `glyph:playlist:...` code you can send as text |

Opening a `glyph.my/p/...` link in a browser opens the
[web player](web-player.md) (`/web/p/<id>`) with the song, album or playlist
ready to play, save to your library or open in the app (link previews in chat
apps still show the rich card). The card shows your playlist's own picture in
big and the colour of your theme. Whoever opens the link needs no account. Without
one, songs from open sources play in full and songs that only YouTube has play in
YouTube's official player.

Songs that Glyph finds on an open source are also plain audio files: `yt-dlp
<link>` downloads them, and other players can add them. Songs that only play from
YouTube cannot be downloaded this way. Turn Glyph links off under
**Settings › Account › Overview › Glyph links when sharing**.

A shared playlist opens as a preview. Nothing is added to your library until you
click **Add to library**. The owner can delete a short link at any time, and all
of them disappear when the account is deleted.

### On a phone

On the phone app and the web player on a phone, **Share** (including artists and
Jam invites) opens a menu from the bottom: a card with the cover and title, the
link, and buttons for **Copy link**, **WhatsApp**, **Telegram**, **SMS**,
**E-mail** and **More** (the phone's own share menu). On the computer the link
is copied right away.

## Send songs to Glyph

Share a song or playlist link (or a music file) from another app to Glyph:

* **Android:** pick Glyph in the share menu. The **Add to Glyph** sheet opens
  right over the app you are in, so you can tick **Liked Songs**, one or more
  playlists, **Save as playlist** or **Play**, and return straight where you
  were without leaving the other app.
* **Computer:** use **Send to › Glyph** or `glyph <link>`. A small window asks
  where the song goes: **Liked Songs** (ticked at the start), one or more
  playlists, or a new playlist, with a **Play** button to listen first.

### Copied music links

On the computer: copy a Spotify, YouTube or other song or playlist link in any
app, switch to Glyph, and a message offers **Add**. Turn it off under
**Settings › System › Offer copied music links**.

## Playlists made together

Under the name of your own playlist you see your picture and name, and a round
**+** button. Click **+** (or choose **Invite to edit** when you share the
playlist) to let other people edit it with you:

- **Invite link**: copy or share the link. Whoever opens it while signed in can
  join.
- **Invite by name**: type someone's `@name`. They see the invite at the top of
  their library and choose **Join** or **Decline**.

People who join can add and remove songs, rename the playlist and change the
order of its songs. Only you can change the picture, remove people and turn the
link off. Each song shows a
small picture of the person who added it. Someone who helps edit a playlist can
leave it from its menu. Tap the pictures or names at the top to see who is in
the playlist and open their profile. Click **+** to invite someone, or to open
the People list of the playlist.

As the owner, the People list also shows **Pending invites**. Click a name or
picture to open that profile, or the **x** next to it to cancel the invitation.
Changes show up on their own while you look at the playlist or the People list
(it checks again every half minute).

A playlist made together can be read by the Glyph server (like playlists shown
on your profile), so it is not end-to-end encrypted. Your other playlists stay
encrypted.

## Find other people's playlists

In Search, playlists that people show on their public profile appear under
**All** and under the **Playlists** filter (when you are signed in).

## Profiles and Taste Match

Guests can open public profiles by link or search for `@handle`. You choose
which playlists and recently played songs appear on your profile. See
[Accounts](accounts.md#profile). To copy a link to someone's profile, use the
menu on their card under **Find people** on [Home](home.md).

**Share** on a [Taste Match](taste.md#taste-match) card makes a link to a picture
with both profile pictures and the score.

## Settings

**Settings › Backup & share** copies all your settings as one line of text or a
file and applies someone else's. API keys, the server address and
device-specific options are never included.

## Equalizer curves

Share an equalizer curve as a code or a file, and import other people's curves
the same way.
