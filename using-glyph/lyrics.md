---
description: Synced lyrics that follow each word, choosing another version, fixing the timing and editing lyrics yourself.
---

# Lyrics

Synced lyrics come from LRCLIB, lrc.red and LyricsPlus (versions from Apple
Music, Musixmatch and Spotify). Glyph asks all sources at the same time and
prefers a word-synced version (Apple Music first), then line-synced lyrics,
then plain text. The current line stays in the middle of the view and lights up as
it is sung. When a version has a time for each word (*word-synced*), each word
lights up on its own; when it only knows when each line starts, the whole line
lights up at once.

The lyrics options (the source button above the lyrics) show where the lyrics
come from and whether they are *word-synced*, *synced* or *plain text*.

Right-to-left scripts fill from right to left.

## When lyrics appear

* Lyrics you have seen before show at once, also without internet.
* For a new song, Glyph does not wait for the slowest source. If a better
  version arrives a moment later, it replaces the first one.
* [Downloaded songs](downloads-and-quality.md) keep their lyrics for offline
  use.
* Glyph looks for better versions again about once a day. With
  [Data saver](downloads-and-quality.md#data-saver) on, it does not.

A version you picked or edited yourself stays.

## Wrong lyrics?

Open the lyrics options and pick another **version**. Glyph lists every
candidate it finds, word-synced, synced and plain, and remembers your choice
for that song. A saved list opens at once.

## Timing

If the lyrics run early or late, shift them in 0.1 second steps under
**Timing** in the same panel. *Reset* returns to the original timing.

## Edit lyrics

**Edit** in the lyrics options opens the lyrics as text. Fix a word, add
missing lines or write lyrics for a song that has none:

* `[mm:ss.xx]` at the start of a line sets when the line starts.
* `<mm:ss.xx>` before a word sets when that word starts.
* **Stamp time** puts the current play time in front of the line with the
  cursor and jumps to the next line, so you can tap along while the song plays.
* `Ctrl+S` or **Save** saves. Glyph keeps your lyrics for that song.

An AI assistant connected to Glyph can also write lyrics for a song, see
[AI assistants](ai-assistants.md).

## Views

*Song + lyrics* shows the cover next to the lyrics, *Lyrics* fills the window.
`Ctrl+L` hides or shows the lyrics, and Glyph keeps that choice. See
[Now Playing and the player bar](now-playing.md).
