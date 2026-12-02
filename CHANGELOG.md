# Changelog

## 1.8.0

- Smarter DJ joins. BolBeats now measures how high or low the notes sit at the end of each part and the start of the
  next, and only lets two songs play on top of each other (beat blend, bass swap, filter sweep, sound handoff) when their
  keys, the notes at the join and their register agree. Otherwise it hands over cleanly with a cut on the beat, a short
  breath or an echo, so the high notes of one song never sit on clashing low notes of another. On 300 test playlists,
  joins that layered clashing keys went from 26% to under 1%.
- Playlist order now weighs key and register as well as tempo, so neighbouring parts sit closer in pitch.
- Parts saved by earlier versions get the new measurement the first time they play.
- Home says when your first mixes are being made from the starter songs, instead of asking you to pick a playlist.
- "Best parts" buttons next to playlists on Home now have a label, not just an icon.
- The first song you play shows a one-time tip: press B to save the part you love.
- Each join in a best-parts playlist reads "fit" next to its number, e.g. "82% fit".
- On the Best parts page, a playlist's cover now opens it, like its name; the round button plays it.

## 1.7.0

- Ten free starter songs come with the app, so a new library is never empty: on the first launch with an empty music
  folder they are copied into two folders, Starter - Classics and Starter - Feel Good. Each becomes a playlist, and
  BolBeats makes the best-parts version of both by itself.
- Your library > Starter songs: remove them once your own music is in. That deletes them from the music folder (with
  their playlists and best parts) and frees the space. Add them back any time, even offline.
- The songs are by Kevin MacLeod (incompetech.com), licensed under Creative Commons: By Attribution 4.0. Credits are in
  the app, in each song's tags and in a CREDITS.txt in each folder.

## 1.6.2

- Pick any part while best parts play: the list button in the player bar shows every part of the playing run and
  plays from the one you click (it opens on the part playing now). On a best-parts playlist's page, double-click a part
  to play from it.
- Fix: next and previous did nothing in "Play all" on the Best parts page.
- Part numbers stay right when a part is left out because its song file is gone.
- Windows: a first build for 64-bit Windows 10 and 11 (an installer). Opening a shared .bolbeats file works there too.

## 1.6.1

- Fix: the cover glow behind Now Playing, and filling in missing covers, could fail for songs whose cover was already
  on screen (a cover first shown as an image was cached without the permission the glow needs to read it).
- Fix: filling in missing covers works with the built-in library (it looked for the old library's stand-in picture).
- Help menu and Version open BolBeats' own GitHub pages; the version no longer fetches release notes from the
  internet.
- Smaller and simpler: removed the unused updater, the analytics switch that did nothing, and leftovers from the
  player BolBeats is built on (web and Docker builds, test channels, Linux installer helpers).

## 1.6.0

- BolBeats' music library is now built into the app. The separate library server it used to bundle (Navidrome) is gone,
  so the app is about 66 MB smaller, starts faster and runs nothing in the background. The first launch moves
  everything over by itself: every song keeps its id, so your best parts, playlists, play counts, favourites, ratings
  and play queue all stay as they were.
- Move or rename a song in Finder and it keeps its best parts and plays (it used to become a new song).
- New, changed and deleted songs show up a moment after you add them to the music folder.
- An artist without a photo shows their album cover instead of a blank placeholder, and "recently added" no longer
  reshuffles when files are copied to a new disk.
- Similar songs and artist radio now work offline, from your own library (same artists, then genre, then folder).
- Lyrics saved in your song files show up, synced when they have time stamps.
- BolBeats now shows in Control Centre's Now Playing and answers the Mac keyboard's play/pause, next and previous keys
  without asking for Accessibility permission, for songs and best-parts playlists alike. Now Playing shows the playing
  part and how far into the playlist you are.
- The last few places that still said Feishin now say BolBeats.

## 1.5.0

- Media keys, the menu bar and the Dock menu now control a playing best-parts playlist (they used to resume the last
  regular song instead), and next and previous work in every best-parts run: Made for you, Tune your own, a song's
  parts and Auto DJ, not only saved playlists.
- Previous works the usual way everywhere: more than 3 seconds into a song or part it starts it again, otherwise it goes
  back one; on the first song or part it starts it again instead of doing nothing.
- Smoother joins for songs full of vocals and rap: overlapping transitions swap the vocal range, so two songs' words
  don't talk over each other.
- More complete best parts: a part no longer stops or starts in the middle of a sung or rapped line. Your parts are
  checked once in the background for this.
- Update a best-parts playlist when its songs get new or longer parts, without making it again: the playlist page offers
  Update playlist, and its menu has Update with new parts. Your order, name and cover stay.
- Auto DJ explains what it does, prefers songs from the same folder, and keeps a best-parts playlist going with more
  best parts that fit when it ends.
- The part editor lets you listen first: click the song or drag the listen bar to hear it from anywhere, then press Start
  here and End here (or [ and ]).
- One menu: right-clicking a part or song on the Best parts pages opens the same ⋯ menu, which now also has Play the
  full song, Edit best parts and Remove.
- The best-parts progress bar is one solid line.
- The app now ships a third-party notices file with the source location of the bundled Navidrome, and identifies itself
  to MusicBrainz with the project page.

## 1.4.0

- BolBeats learns your taste in best parts. Give the playing part a thumbs up or down from the player bar, skip what
  you don't like, or trim and stretch a part it found: after a few edits, new parts follow your usual length and start.
  Thumbs down, or a part you keep skipping, is left out of what BolBeats plays for you; thumbs up parts get their own
  made-for-you playlist. Everything it learns stays on your Mac.
- "What BolBeats has learned" on the Best parts page says it in plain words, can re-pick the parts BolBeats found to
  fit, and can forget it all. Parts you made, edited or rated are never changed.
- Share a best-parts playlist: Share or Save playlist file in its menu makes a tiny .bolbeats file (no audio inside).
  Open it with Open a shared playlist, or double-click it, and BolBeats builds the same playlist from your own songs,
  keeping the joins and the cover, and tells you which songs you don't have.

## 1.3.0

- Longer best parts: a part now starts with a phrase of build-up, plays the whole hook, and carries on through what
  follows while it is just as big. Every part is 25 seconds or more (on 92 test songs the typical part went from 22 to
  31 seconds).
- More songs get a second best part, and quiet intros or verses are no longer picked as one.
- Your older parts are checked once in the background: short parts BolBeats found are lengthened, and any other short
  part is only ever extended around itself, so nothing you picked is lost. Parts you make or edit are never changed.
- A smaller app: 395 MB installed instead of 657 MB, and a 179 MB download.
- Artists show the cover of one of their songs instead of a blank picture.
- Song titles get more room in track lists, and the filter panel floats over the list in small windows.
- Music news opens in under a second after the first visit.
- Fixed: the player bar showed an old time when nothing was playing.

## 1.2.0

- Best parts only: one switch in the player bar, and whatever you play (an album, an artist, search, your queue) plays
  just each song's best parts, then the next song. A song without parts gets them found on the fly. Switch it off for
  full songs.
- Several best parts by default: best-parts playlists and Let BolBeats pick use every part a song has, and the parts you
  already had are checked once in the background for more (BolBeats tells you when it finds some).
- Longer, complete parts: every part is at least 15 seconds, ends where its musical phrase ends, on a breath, and has no
  upper limit, so a part can be a whole section of the song.
- A song whose file was deleted, or that can't be played, is skipped instead of stopping the whole playlist; a
  best-parts playlist plays the rest of its parts.
- Fixed: the song you were on when you opened BolBeats sometimes wouldn't play.

## 1.1.0

- Every best part, not just one: BolBeats now finds each section of a song that stands out (the hook, plus a drop,
  a post-chorus or a second hook that sounds different). There is no fixed number; each song decides. A part that
  changes to a clearly different sound halfway is split into two.
- Best-parts playlists use all of them: when a song has several parts, songs take turns wherever their joins fit, and a
  song's parts always play in time order. This applies to Let BolBeats pick, your hand-picked parts, ticked parts and
  Play all.
- The part editor shows every suggested part as a chip, with Add all.
- Pick the parts yourself, then choose Let BolBeats arrange them or Keep my order; edit the result any way you like.

## 1.0.0

The first release of BolBeats.

- Best parts: the hook of every song found automatically (chorus detection with natural, phrase-length parts), or marked
  by hand with B or on the waveform; any number of parts per song.
- Best-parts playlists: parts mixed with tempo and key aware transitions, Smoothest flow and Mashup ordering, drag to
  reorder, add songs, preview and change any join, save as WAV.
- Made for you mixes, hook of the day, listening streaks and quick keys 1 to 6.
- Your folders are your library: folders become playlists, a song saved twice shows once, new songs join automatically,
  artists split properly.
- Song details and covers filled in from free lookups, with backups and undo.
- Custom playlist covers: generated art, emoji or your own picture.
- Music news for the artists you follow.
- The Glow design, real macOS full screen, and the player bar follows a playing best-parts playlist.
- Fast and light: parts are cut straight from MP3 frames, so a 22-part mix starts in under half a second.
- Private: no account, no analytics, no auto-updates; the bundled library listens on 127.0.0.1 only.
