---
description: How Glyph learns your music taste, Daily Mixes, the taste profile page, Glyph Drift radio, and how to keep it all on your device.
---

# Taste, Daily Mixes and Drift

Glyph learns what you like from what you play, replay, finish, skip and like.
It uses that for the songs on **Home**, **Daily Mixes**, radio, the
*Recommended* songs under your playlists and the order of search results.

It is on by default. Switch it off under **Settings › Playback › Content ›
Music taste & Daily Mixes**.

## Daily Mixes

**Home › Made for you** shows mixes built for you: *Daily Mix*, *For your mood*,
*Right now* (fits the time of day) and *Discovery* (new artists close to your
favourites), and the *Weekly Mix*. Open a mix to play it, or press **Save as
playlist** to keep it. Press the same button again to remove a saved mix from
your library, as long as you have not changed the playlist.

The mixes stay the same all day; only *Right now* follows the time of day. The
*Weekly Mix* stays the same all week. Search for "Today's Mix" to find your
mixes, or for "Weekly Mix". Search for a style or mood like "chill jazz" and
Glyph makes a mix for it at once from your music; it stays the same that day.

## Good or not?

**Your taste** opens in the **Easy** view. Press **Start**: Glyph plays songs
one after another and you answer **Good**, **Not for me** or **Skip**. Good
songs only shape your taste; they land in no playlist. Every 5th song is from a
genre you never play, so Glyph can find new things you like, and every 7th card
is an artist to get to know, with three of their songs: tap **More of this** or
**Less of this**. Everything described below is under **Advanced**.

## Your taste profile

Open **Your taste** from *Made for you* on Home, from the Library, or with
**Settings › Playback › Content › Your taste profile**. The page shows:

* what you are in the mood for right now (for example *Discovery*, *Deep focus*
  or *High energy*) and how much energy and discovery Glyph aims for,
* your top genres, moods and eras; tap a mood to get more of it,
* which genres fit each time of day (morning, afternoon, evening, night). Glyph
  suggests them at that time; skipping a suggestion lowers that genre for that
  time only.
* when you listen, how many songs you finish and how varied you listen,
* **Styles & versions** (Live, Acoustic, Remix, Slowed, Sped up, Lo-Fi, ...):
  tap one to *Prefer*, *Avoid* or reset it,
* **What you like** and **What you avoid**, with *Restore* for an artist you
  want back,
* picks *From similar listeners*.

**Tune taste** lets you pick three or more favourite artists or songs, so Glyph
knows you from the start. The same picker is the first step of the first start; it
is optional. **Reset taste profile** forgets what Glyph learned (skips, picks,
disliked songs, genre choices); your liked songs and playlists stay.

**Not interested in this song** in a song's menu keeps it out of your mixes and
suggestions. *Allow this song again* undoes it.

## Taste Match

Open another person's profile to see how closely your tastes match. Glyph
shows one percentage. You can discover songs from their top songs or save a
mix of both people's favourites as a playlist.

To get a match with a friend, you both need a public profile, the **Top
songs** card turned on and Taste match not set to *Nobody*. With *Mutual
follows*, you also follow each other. Under **Settings › Account › Profile**,
a short checklist below Taste match shows what is still missing, with a
button to turn it on. Then play a few songs, so you both have top songs.

Choose **Settings › Account › Profile › Taste match** to let everyone,
mutual follows (the default) or nobody compare with you. Your profile and
top songs must be public. Blocking someone hides both profiles from each
other. You can unblock them in your profile settings.

**Share** on the Taste Match card makes a link to the picture with both
profile pictures and the score, like `https://glyph.my/m/AbC123xy`. Chat apps
show the picture as a large preview; opened in a browser, the link shows the
picture and a button to your profile. Sharing again with the same person
keeps the link and puts in the new picture. The link is deleted with your
account.

When both profiles share Taste Match and use the server Taste engine, Glyph
sends the server the relative shares of favourite genres, moods and decades
with the top songs. The server compares genres (45%), moods (25%), decades
(15%) and artists on the top songs (15%). It counts only categories available
for both listeners. Other listeners receive just the overall score. If a
taste summary is missing, Glyph compares the artists on the songs instead.

## Server or only this device

By default the Glyph server helps: it gets taste signals (your top and skipped
artists, the last songs of this session) and answers with recommendations,
mixes and picks from similar listeners. To learn which artists go together, the
server keeps artist pairs from many listeners, each listener only as a hashed
id.

With **Advanced** on (see [Settings](settings-reference.md)), turn off **Settings › Playback › Content › Server-powered Taste engine** to keep
everything on this device. Glyph then builds mixes and radio itself. The same
happens offline and on servers that do not offer it yet.

**Genre, mood & era tags** looks up tags for your top artists, so mixes can be
grouped by vibe. Switch it off if you do not want that.

With the server Taste engine on, your taste (plays, skips, likes and your start
picks) syncs with your account and is in your data export. Turn the engine off
and it stays on the device; when you turn it back on, the changes go up.

**Export** and **Import** under **Settings › Playback › Content** save your taste
profile as a file and load one (with **Advanced** on). Import also reads a full
data export from the server.

## Glyph Drift (beta)

A radio for when the queue ends, made from Glyph's own taste instead of
Last.fm. Songs you play to the end lead the way, skipped songs steer it away,
and it adds a few songs at a time, so it follows your mood. It does not need a
Last.fm key.

In the apps and the [web player](web-player.md), enable **Advanced** in
Settings. Open **Playback › Content**, turn on **Music taste & Daily Mixes**,
then switch on **Glyph Drift (beta)**.

## Settings file

```toml
[taste]
enabled = true              # Music taste & Daily Mixes
server_collab = true        # Server-powered Taste engine; false = only this device
metadata_enrichment = true  # Genre, mood & era tags
drift_radio = false         # Glyph Drift (beta)
```

See [Settings file](config-file.md).
