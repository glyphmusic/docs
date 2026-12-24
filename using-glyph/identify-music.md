---
description: Find out which songs are in a file, a video link or a recording, on your device or with Shazam.
---

# Identify music

Name the songs in an audio or video file, a short video or what is playing
around you. It is in the desktop and Android apps (Glyph 0.20.6 or newer), not
in the web player.

Press the **Identify music** button (the sound wave) in the search field.

## Choose how to match

| Mode | Compares with | What leaves your device |
| --- | --- | --- |
| **On this device** (default) | your [local files](local-files.md) and downloads | nothing for a file or recording |
| **Shazam** | the Shazam catalog | audio fingerprints, not the recording itself. Matches are then looked up in Glyph by title and artist |

*On this device* only finds songs you already have. The first scan builds a
local index, so it takes longer than later ones. You can stop it: the songs
checked so far stay in the index.

## Choose what to check

| Source | How | Where |
| --- | --- | --- |
| Video link | paste a YouTube, TikTok or Instagram link and press the arrow. A link already in the search field is filled in | desktop and Android |
| File | **Drop or choose an audio or video file** (on Android: **Choose file**) | desktop and Android |
| **Microphone** | listens for 12 seconds | desktop |
| **System audio** | records 12 seconds of what your computer plays. Windows records it directly. On other systems, include sound in the sharing window | desktop, where your system supports it |

Video links:

* Only public videos work. For Instagram use a reel or post link.
* YouTube links need r-dlp or yt-dlp on a computer (**Settings › Playback ›
  Sources › YouTube extractor**), or a signed-in Glyph server. On Android, YouTube links work when you
  are signed in.
* A link downloads the video first, so you need to be online even with *On this
  device*.

Limits:

* A clip needs at least 2 seconds of audio and can be up to 3 hours long.
* Dropped files and files chosen on a phone can be up to 2 GB.

## Results

A bar shows the progress; **Stop** ends it. Glyph checks a long clip in short
parts, so a mix can give many songs. The time beside a song is where it was
found. With Shazam, songs appear one by one, and a long clip takes a while
(about 15 minutes for an hour of audio).

For each song you can play it, search for it or like it. **Save all as
playlist** keeps the whole list.

If *On this device* finds nothing, **Search with Shazam** checks the same clip
again without a new recording.

## Messages

| Message | What to do |
| --- | --- |
| *No match found* | Record or cut a part with less talking and noise, or try **Shazam**. |
| *No sound arrived. Play something or check the selected microphone.* | Start the music first, or pick another microphone in your system settings. |
| *Add music folders or download songs first, or select Shazam.* | *On this device* has nothing to compare with. |
| *Choose a playable file with at least two seconds of audio.* | Use another file. |
| *Could not load this video. Try a public YouTube link or a file.* | Check that the video is public and you are online, or download it and choose the file. |
| *Shazam is unavailable. Try again later or use local matching.* | Check your connection or switch to **On this device**. |
| *Allow audio capture and include sound when sharing.* | Allow the microphone, or tick sound in the sharing window. |
| *Use a clip of up to 3 hours. Dropped and mobile files can be up to 2 GB.* | Shorten the clip. |
