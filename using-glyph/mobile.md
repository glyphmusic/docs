---
description: Using Glyph on Android: touch gestures, sharing songs to Glyph, notifications, background playback and updates.
---

# Android app

Glyph runs on Android 8 or newer with a layout made for phones and native
background playback. See [Install](../getting-started/install.md#android-preview)
to download the APK and keep it updated.

## Touch gestures and shortcuts

* **Save to a playlist from the heart:** press and hold any heart icon (in
  lists, the mini player bar or the full-screen player) to open the **Save to**
  menu. Tick Liked Songs or one or more playlists, or tap **New playlist**.
* **Right-click menus on phones:** pressing and holding other player buttons
  (such as previous, next, shuffle, repeat or volume) opens the same extra
  menus desktop users get with a right-click.
* **Queue swipes:** in the queue, swipe a song to the **right** to add it to
  the queue again, or to the **left** to remove it. Songs you added yourself
  show a small queue mark in the accent colour before the artist name.
* **Jump to the current list:** in the full-screen player, tap **Playing from …**
  at the top to open that playlist, album, Liked Songs or artist.
* **Bulk remove:** in Liked Songs or your own playlists, tap the select button
  (circle with a check) to pick several songs and remove them in one step.
* **Output on the phone:** when a Bluetooth box or headphones are connected, the
  Connect panel lets you pick where music plays: there or on the phone speaker.
  A newly connected box takes over again, as on Android.
* **Voice assistants:** Google Assistant, Bixby and other assistants can control
  Glyph. Say "play my favourite songs by … on Glyph", "play … on Glyph", "play
  songs like … on Glyph" or "search for … on Glyph". Pause, play and next work
  by voice too.
* **Song credits:** open **Song info** in the player to see writers, producers
  and performers when MusicBrainz has credits. Tap **Show all** for the full
  list grouped by role.
* **Lyrics under cover:** the menu of the full-screen player switches the
  lyric line below the cover on or off.
* **Swipe the player bar:** swipe left or right on the mini player bar to skip
  a song, or swipe up to open Now Playing and the lyrics.
* **Collapse the player:** with [Liquid Glass](appearance.md#liquid-glass-and-apple-music-style) active and the tabs at the bottom, drag the mini player
  down or tap its chevron to reduce it to the cover in the bottom dock. Tap the
  cover to expand it again.
* **Pull to refresh Home:** at the very top of Home, pull down and let go to
  load fresh recommendations.
* **Shake to send feedback:** shake your phone to open **Send feedback**. Tick
  **Don't show again** in it, or switch it off under **Settings › About ›
  Support › Shake to send feedback**.

## Share menu and opening files

* **Share from Glyph:** tapping **Share** on a song, playlist, album, artist,
  Jam invite or yearly recap opens a bottom sheet with the cover, link and
  buttons for **Copy link**, **WhatsApp**, **Telegram**, **SMS**, **E-mail**
  and **More** (Android's own share menu).
* **Share to Glyph without leaving the other app:** share a Spotify, YouTube,
  Deezer, SoundCloud or Glyph link (or a music file) to Glyph from another app.
  The **Add to Glyph** sheet opens right over the app you are in, so you can
  pick Liked Songs, one or more playlists, **Save as playlist** or **Play**,
  then go straight back where you were. Nothing is added without asking.
* **Open with Glyph:** opening an MP3, FLAC, OGG, M4A, AAC, WAV or MKA file
  with Glyph opens the same sheet. Songs added this way keep playing from the
  file.

## Home screen widgets

Press and hold an empty spot on your home screen, tap **Widgets** and pick
Glyph. There are five:

| Widget | Shows |
| --- | --- |
| **Player** | song, cover and the play controls |
| **Mini player** | song with play and next |
| **Cover** | the cover with play and next |
| **Liked Songs** | plays your Liked Songs in one tap |
| **Playlists** | Liked Songs, your playlists and a search button |

## Notifications

Glyph can notify you on Android when:

* someone **invites you to a playlist** (tap to open the invite).
* an **AI assistant asks for access** to Glyph (tap to open Glyph and answer;
  this one always comes, since it needs an answer).
* a **new version** of Glyph is ready to install (tap to open the update page).
  Until you update, a small badge shows on your profile picture and an update
  card in the side drawer takes you to Settings › About.
* an **artist you follow** puts out a new album, EP or single (several releases
  at once are grouped into one notification; tap to open the release).

Glyph checks about twice a day in the background, even while the app is closed.
Switch each kind off under **Settings › Notifications**, or manage the channels
directly in Android's app notification settings.

The notification center behind the bell is fuller: it also shows **activity**
(when someone joins your shared playlist or your Jam) and **Jam requests**
(when someone wants to join your Jam), and it keeps everything on every device.
Turn the bell off under **Settings › Notifications**, or click a notification
to open what it is about.

## Background playback and offline mode

* Audio plays through a native Android media service, so music keeps playing
  with the screen off and responds to lock-screen, Bluetooth and headphone
  controls. The Glyph note icon appears in the status bar while music plays.
* Drag the bar in the media player to jump in the song. Under **Settings ›
  Playback**, **Media player buttons** swaps "Add to Liked Songs" for Shuffle
  and Repeat.
* When you lose your connection, the offline bar links straight to
  **Downloads**, and a sheet lists Downloads and every playlist with downloaded
  songs, ready to play. The library shows Recently played, Downloads and pinned
  lists, like on the computer. Downloaded songs, local files and cached audio keep playing;
  previously opened artist pages and albums still show their cached copy.

## What stays desktop-only

A few desktop system features do not apply on phones: local music folder
scanning, autostart / system tray, Discord Rich Presence, MPD output and
rebindable desktop keyboard shortcuts. Everything else (including end-to-end
encrypted sync, Connect, Jam, equalizer, crossfade, volume levelling, downloads
and plugins) works on Android too.

## Related error codes

See [Error codes: Android & Wear OS](../help/error-codes.md#mob-android-wear-os) (`GX-MOB-*`), including [`gx-mob-004`](../help/error-codes.md#gx-mob-004) / [`gx-mob-005`](../help/error-codes.md#gx-mob-005) (WebView load/renderer crash), [`gx-mob-007`](../help/error-codes.md#gx-mob-007) (background playback service), and [`gx-mob-008`](../help/error-codes.md#gx-mob-008) / [`gx-mob-009`](../help/error-codes.md#gx-mob-009) (Wear OS). Machine-readable list: [errors.glyph.my/area/mob](https://errors.glyph.my/area/mob).
