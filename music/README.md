# Music in Chồi Ơi

Every music file here is **our own recording**: the notes of famous classical pieces (all public domain) were written by hand in
`tools/music/compose.py`, turned into MIDI, and played by FluidSynth with the **FluidR3 GM** instrument set
(© Frank Wen, released under the **MIT licence**). No outside recording is used, so there is no licence to check for the recordings.

To make them again: `apt install fluidsynth fluid-soundfont-gm`, `pip install mido`, then `python3 tools/music/compose.py music`.

**Loudness (20/10):** every clip is brought to the same loudness (EBU R128, about −17 LUFS) with a limiter, so the clips sound about
as loud as each other. Nobody has to turn the volume up for a quiet piece and then get a fright at a loud part.

| File | Piece | Used for |
|---|---|---|
| `ode-box.mp3`, `nacht-box.mp3`, `lullaby-box.mp3`, `mountain-box.mp3`, `moonlight-box.mp3`, `fifth-box.mp3` | the best-known part of each piece (20–38 s) | the Music box (a piece opens there once the child has heard it in a level) |
| `feel-excited.mp3` | Mozart, Eine kleine Nachtmusik | excited (Màn 2 lanterns) |
| `feel-sad.mp3` | Beethoven, Moonlight Sonata | sad (Màn 2 lanterns: the other lantern) |
| `feel-tired.mp3` | Brahms, Lullaby | tired (Màn 3 music box) |
| `lullaby-box.mp3` | Brahms, Lullaby | under Ben's bedtime (Màn 2) |
| `feel-scared.mp3` | Grieg, In the Hall of the Mountain King | scared, in a playful way (Màn 3 music box) |
| `feel-angry.mp3` | Beethoven, Symphony No. 5 | angry |
| `feel-happy.mp3` | Beethoven, Ode to Joy (Symphony No. 9) | music that sounds happy. Ode to Joy is kept for the treasure chest at the end of Màn 7 (it opens in the Music box there) |
| `surprise-box.mp3`, `feel-surprised.mp3` | Haydn, Symphony No. 94 "Surprise" | not used now (it sounds more startling than surprised); kept for Unit 2 (hearing: loud and quiet) |

## Songs, a dance and animal voices for Unit 2–7 (28/12/2026, phiếu #28)

Made by `tools/music/u2_nhac.py` (`python3 tools/music/u2_nhac.py music`). Again **our own recordings**: notes written by hand, played with the
FluidR3 GM instrument set (MIT licence) through TinySoundFont; the animal voices are **synthesised** with numpy (no outside recording).
Same loudness as the other clips (EBU R128, a limiter); the animal voices a little quieter (−19 LUFS).

| File | What it is | Source | Used for |
|---|---|---|---|
| `hskt-1.mp3` (24 s), `hskt-2.mp3` (20 s) | "Head, Shoulders, Knees and Toes", without words: four counting clicks, then the tune once. `-1` at 96 beats a minute, `-2` quicker (120) and an octave higher | The traditional English tune **"London Bridge Is Falling Down"** (18th century, public domain), one of the two tunes this children's song is commonly sung to. Our own arrangement (marimba, flute, guitar, bass, light percussion) | Unit 2 Màn 0: the song page (`hskt-1`), and the child's own turn (`hskt-2`) |
| `dance.mp3` (17 s) | a party dance, 124 beats a minute, 8 bars with a clear ending | **Written by us** for this app (steel drum, marimba, bass, hand claps) | Unit 2 Màn 10: "Everybody dance!", the stomp-and-shake page, and the drum game |
| `sfx-duck.mp3` | three hoarse quacks (mid register, nasal) | synthesised | the duck, wherever it calls (`u2sfx('quack')`) |
| `sfx-frog.mp3` | two low croaks, "rib-bit, rib-bit" (single pulses, under 700 Hz) | synthesised | the frog (`ribbit`) |
| `sfx-bird.mp3` | a run of high, clear chirps with a trill (above 3 kHz) | synthesised | the little bird (`tweet`) |

Nobody has listened to these by ear yet: they were checked by their notes (the tune, bar by bar) and their spectra (the three animals sit in three
different registers). If an animal still does not sound like itself to a child, the next step is a real recording with a clear licence (CC0 / public domain).
