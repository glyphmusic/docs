---
description: Slowed and sped up sound, crossfade, volume levels, normalization, equalizer, spatial audio and playing on MPD.
---

# Sound

Everything here applies to songs Glyph plays itself, not to the embedded
YouTube or SoundCloud players. Without an account, YouTube songs play in
YouTube's own player, so these settings do not change them.

Crossfade and volume settings are under **Settings › Playback › General**, the
equalizer under **Settings › Equalizer**.

| Setting | What it does |
| --- | --- |
| Crossfade | 0 to 20 seconds of overlap. If a song ends in several seconds of silence, Glyph starts the next song earlier. |
| Volume level | Loud, Normal or Quiet overall (with **Advanced** on) |
| Normalize volume | gives every song one steady loudness across its whole length |
| Equalizer | 10 bands, presets, your own curves; share them as code or file |
| Bass | extra bass below about 90 Hz on top of the equalizer curve |
| Headroom | lowers the level before the equalizer so strong boosts do not clip (with **Advanced** on) |
| Output | the system default or a chosen device |

## Slowed, sped up and reverb (the Sound menu)

Click the sound button in the player bar, or the sliders button in Now Playing
(next to the volume on the computer, in the button row on the phone), to open
**Sound**. The switch next to the title turns all of it on or off at once.

| Part | What it does |
| --- | --- |
| Original, Slowed, Sped up | One tap for a ready sound. Slowed is a bit slower and deeper with some reverb, Sped up is faster and higher. Original plays the song as it is. |
| Save for song | Keeps the sound you have now for this song only. It comes back every time the song plays, on all your devices. Tap again to remove it. |
| Advanced | Opens the sliders and switches below. The line shows what is changed right now. |
| Speed | 0.5x to 2x. Click the number to go back to 1x. |
| Pitch | Higher or deeper, in semitones. Click the number to go back to 0. |
| Reverb | How much room echo. Click the number to turn it off. |
| Tape link | On: speed and pitch move together, like a record or tape played faster or slower. Off: change them on their own. |
| Keep active | On: the sound stays when the next song starts. Off: the next song plays as it is (unless it has its own saved sound). |
| Real versions | Before changing the sound live, Glyph looks for an official slowed or sped up release by the same artist and plays that instead. The versions it found show in a list at the top. |

The round arrow at the top resets speed, pitch and reverb. Like the rest of
this page, the Sound menu works on songs Glyph plays itself, not on the
YouTube or SoundCloud players.

## Volume levelling (Normalize volume)

With **Normalize volume** turned on, Glyph measures each song once in the
background (the way streaming services do: deep bass counts less, and quiet
parts or silence are left out) and remembers the result. Every song then gets
one fixed gain for its whole length, so a loud chorus, scream or bass drop does
not turn the rest of the song down.

## Bass and headroom

Both are on the **Settings › Equalizer** page and work while the equalizer is
on.

* **Bass** (−12 to +12 dB) lifts or lowers everything below about 90 Hz, on
  top of the curve. The curve's own 32 Hz and 64 Hz bands still work. The
  equalizer does not change how loud a song is levelled: with volume levelling
  on, a bass boost uses the headroom levelling already created and only catches
  momentary bass peaks without turning the rest of the song down.
* **Headroom** (0 to −12 dB) turns the level down before the equalizer. Boosted
  bands can push loud songs past the maximum and distort (clipping); a few dB
  of headroom prevent that. Glyph already leaves some room for boosts by
  itself; this setting adds to it.

**Reset to flat** puts the curve, bass and headroom back to 0 dB.

## Mono, stereo and spatial

**Settings › Playback › General › Sound** (with **Advanced** on, or right-click the volume button):

* **Mono** plays everything on both sides.
* **Stereo** plays songs as they are.
* **Spatial** plays songs that have a real surround version (5.1, 7.1) with
  their speaker positions, rendered for headphones with a head model (HRTF)
  and a small room: sounds come from where they were placed.

Not every song supports spatial audio. Most music only exists in stereo, and
stereo songs play in normal stereo: Glyph does not fake a spatial effect.

While Spatial is on *or off*, Glyph checks the songs you see in the background:

1. Your own files: do they have more than two channels?
2. The song's YouTube video: does it offer a surround stream?
3. If not, it searches for another upload of the same song in 5.1 and checks
   that one. Only uploads with the same title, artist and length count.

Songs with a surround version get an orbit icon next to the title. Hover it to
see the number of channels. The checks run one at a time and are remembered
for a few weeks, so they cost very little.

The Glyph server does the search by default and keeps the answer (artist,
title and video id only, never audio), so every listener gets it at once
instead of searching the same song again. Only in the *This device* mode does
Glyph search on this computer instead. A client still checks the stream
before playing it.

## Play on another computer (MPD)

Glyph can send songs to a [Music Player Daemon](https://www.musicpd.org) on
another computer and act as its remote. Enter `host:port` (or
`password@host:port`) under **Settings › Playback › General › Play on MPD** (with
**Advanced** on, not on phones). Songs that only work in an embedded player keep
playing on this computer.

## Background animation

The glow and background videos pause when you switch windows and resume when
you return. To keep them moving, turn on **Advanced** and switch off
*Save power in the background* under [Appearance](appearance.md).
Looping interface and theme animations still pause. Music keeps playing.
