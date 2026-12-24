---
description: Layout, Liquid Glass, Apple Music style, themes, fonts, backgrounds, text size and performance settings.
---

# Appearance

Everything here is under **Settings › Appearance**, which has three tabs:
*General*, *Home* and *Beta*. Settings marked "With **Advanced** on" are also
behind **More options** on their page.

| Setting | What it does |
| --- | --- |
| Language | the interface language; empty follows your system |
| Text size | Compact, Standard or Enlarged text in lists, headings and bars; with **Advanced** on, finer steps from 90 to 130 % |
| Motion | **System** follows your device setting, **Reduced** keeps animations short, **Normal** always plays them. Only on this device |
| Background visualizer | the shape of the glow behind the app (see below) |
| Glow strength | how strongly the glow shows behind the interface. With **Advanced** on. |
| Music reaction | how strongly the glow moves with the music. With **Advanced** on. |
| Show covers as ASCII art | draws covers through the ASCII ramp: in lists, folders and Now Playing |
| Colour theme | accent colour and background while no song brings its own colours; [plugins](plugins.md) add more |
| ASCII effects | text and pictures decode in, loading placeholders shimmer as ASCII; off by default with reduced motion |
| Mini player | a slim bar or a card with a big cover (computer apps) |
| Now Playing background | **Off**, **Moving cover** or **Artist image** (**Cover fullscreen** on phones), see [Now Playing](now-playing.md#background) |
| Always show connection quality | keeps the connection bars at the top right, not only when the connection is slow or lost |
| Always show playback mode | shows at the top right where search and playback run |
| Font | Figtree, Onest or Inter. With **Advanced** on. |
| Icons | filled or outline icons. With **Advanced** on. |
| Color at the top of lists | tints the top of playlists, albums and mixes with their cover colour. With **Advanced** on. |
| Cover accent color | tints the phone player and mini bar with the song's cover colour. With **Advanced** on. |
| Performance | **Full effects** or **Performance mode** (see below) |
| Animations | **Graphics card (GPU)** or **Processor (CPU)** draws the background (see below). With **Advanced** on. |
| Save power in the background | pauses the glow and background videos when you switch windows, and reduces background memory use on Windows. With **Advanced** on. |
| Startup animation | streams of light form the logo when Glyph starts. With **Advanced** on. |

## Layout

On desktop, **Sidebar** puts navigation on the left or right and **Player**
moves the player bar to the bottom or top. On phones, **Profile button**
moves your picture and its menu to either side of the top bar.

Under **Settings › Appearance › Home**, drag sections to reorder them or
switch individual sections off. On phones the greeting stays in the header.
More about the page itself: [Home](home.md).

## Liquid Glass and Apple Music style

Open **Settings › Appearance › Beta**. Liquid Glass and Apple Music style stay
on this device. Signed in, you also find the **Video mode** switch there, see
[Music videos](now-playing.md#music-videos).

* **Liquid Glass** changes navigation, menus and player controls. Start with
  **Clear**, **Regular** or **Thick**. Adjust **Blur**, **Tint**, **Edge light**,
  **Saturation** and, where supported, **Refraction**. **Liquidity** sets
  how far controls stretch as you use them. Switching presets keeps that value.
* **Apple Music style** (not on phones) changes the layout on wide screens,
  with or without glass. It temporarily hides plugin styles and embedded plugin panels. Switch
  it off to see them again.

Performance mode, reduced transparency and forced colours pause glass effects.
On phones, active glass lets you [collapse the mini player](mobile.md#touch-gestures-and-shortcuts).

## Background playback on Windows

With **Save power in the background** on, Glyph asks WebView2 to use less
memory after a few seconds in the background. Minimizing the window lets it
sleep while music continues. Restoring it wakes the interface. When another
program such as an installer asks Glyph to quit, playback stops and Glyph exits.

## Background visualizer

The glow behind Glyph has four shapes: **Beam**, **Band**, **Sunrise** and
**Horizon**. With **Automatic (per song)** every song picks one; choose a shape
to keep your favourite for every song and page. The colours still change with
each song.

**Solid** shows one plain colour instead of a glow. When it is picked, a
**Colour** row lets you choose it: the theme's own colour, a few dark ones, or
any colour you like.

## Background picture

Under **Background**, put your own picture, GIF or short video behind Glyph
instead of the glow:

- **Add media** picks a PNG, JPEG, WebP, GIF, MP4 or WebM file. Glyph makes big
  still pictures smaller (at most 3840 pixels on the longest side). GIFs and
  videos stay as they are and can be up to 12 MB. Glyph keeps a copy, so the
  original file can move or go away.
- Click a tile to show it, or **Glow** to go back to the glow. Picking a
  glow shape also brings the glow back.
- **Darken** makes the picture darker so text stays easy to read. **Blur**
  makes it soft (40 % at the start).
- Hover one of your own tiles and click **×** to remove it. Up to 40 files.
- [Plugins](plugins.md) can bring pictures too; they show the plugin's name
  below them and go away with the plugin.

- **Text contrast** (with **Advanced** on): *Auto* switches the text between
  light and dark to fit how bright the picture is; *Light* and *Dark* keep one.

**Darken** and **Text contrast** appear while a picture or video is picked.

Signed in on a computer or Android app, your pictures are saved with your
account (needs server 0.13.2 or newer), and the one you pick shows up on your
other devices. They count toward your account storage. A file over 4 MB, such
as a large GIF or video, stays on the device where you added it. Signed out,
pictures stay on this device; in the browser player they are kept in the
browser. To keep a different picture
selected on one device, turn off **Background picture** in its
[account sync settings](accounts.md#choose-what-syncs).

## Text size

Text size changes the text, not the layout: buttons, covers and spacing keep
their size. Each device keeps its own text size; it is not synced.

## Performance mode

**Performance mode** reduces the work Glyph does on older computers,
laptops on battery and phones. The glow and its ASCII characters move together
at a target of 60 fps with **Full effects** and 24 fps in **Performance mode**.
On phones the background always moves at a much lower rate, so the phone stays
cool and the battery lasts longer. When Android reports that the phone is
getting hot, Glyph pauses animated backgrounds until it cools down.

* Glyph draws the background on a coarser grid.
* Text and pictures appear without the decode effect. ASCII loading placeholders stay still.
* Panels and dialogs no longer blur what is behind them.

The colours and shapes stay the same. On first start, Glyph checks your device
and recommends either full effects or performance mode. Each device keeps its
own choice; it is not synced.

## Animations

**Animations** chooses who draws the moving background:

* **Graphics card (GPU)**, the default: the graphics card draws the glow and
  its characters, so the processor stays almost free. A device whose graphics
  card cannot do it (no WebGL 2) uses the processor instead, and the setting
  says so.
* **Processor (CPU)**: the processor draws everything, without the graphics
  card. Pick this when the background flickers, stays black or looks wrong. It
  uses more power.

When GPU rendering starts, Glyph runs a quick self-check against the processor's
result. If a graphics driver draws a black or broken frame, Glyph switches to
**Processor (CPU)** automatically, tells you, and locks GPU mode on that device
until you click **Try again** under **Settings › Appearance › Animations** (with **Advanced** on).

Both look the same, and the change takes effect at once. It works together
with performance mode. Each device keeps its own choice; it is not synced.
