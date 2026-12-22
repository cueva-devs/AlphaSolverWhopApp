# Audio Assets for AlphaSolver Promotional Video

This directory contains all audio assets used in the promotional video.

## Directory Structure

```
public/audio/
├── background-music.mp3      # Background music track (45 seconds)
├── sfx/                      # Sound effects directory
│   ├── impact-whoosh.mp3    # Opening impact/whoosh sound
│   ├── ui-click.mp3          # UI interaction clicks
│   ├── success-chime.mp3    # Success/completion sounds
│   ├── processing-tech.mp3  # Processing/simulation sounds
│   ├── metric-reveal.mp3    # Number/metric reveal sounds
│   ├── emphasis-hit.mp3     # Emphasis moments
│   └── power-hit.mp3        # CTA/power emphasis sounds
└── README.md                # This file
```

## Required Audio Files

### Background Music (`background-music.mp3`)

**Requirements:**
- Format: MP3 (or WAV)
- Duration: 45 seconds (or loopable)
- Genre: Modern, tech-forward, energetic but not overwhelming
- BPM: 120-140 (moderate energy)
- Volume: Will be mixed at 25% max volume
- Style: Should complement voiceover without competing

**Recommended Sources:**
- Epidemic Sound (royalty-free)
- Artlist (royalty-free)
- YouTube Audio Library (free)
- PremiumBeat (royalty-free)

**Notes:**
- Music should fade in over first 1 second
- Should maintain consistent energy throughout
- Should build slightly toward CTA (35-45s)
- Will fade out over last 0.5 seconds

### Sound Effects (`sfx/`)

All sound effects should be:
- Format: MP3 or WAV
- Duration: 0.5-2 seconds each
- Volume: Normalized (will be mixed at 12-20% volume)
- Style: Modern, clean, professional

#### Required SFX Files:

1. **impact-whoosh.mp3**
   - Used: Opening impact (0.2s), scene transitions (26.5s)
   - Style: Subtle whoosh/impact sound
   - Duration: ~0.5-1 second

2. **ui-click.mp3**
   - Used: UI interactions (5.5s, 32s)
   - Style: Clean, modern click sound
   - Duration: ~0.2-0.5 seconds

3. **success-chime.mp3**
   - Used: Success moments (11s, 17s, 22s)
   - Style: Pleasant, subtle chime
   - Duration: ~0.5-1 second

4. **processing-tech.mp3**
   - Used: Simulation/processing sounds (12.5s, 40s)
   - Style: Tech/processing sound, not too harsh
   - Duration: ~1-2 seconds

5. **metric-reveal.mp3**
   - Used: Number/metric reveals (18.5s)
   - Style: Subtle reveal sound, number-focused
   - Duration: ~0.5-1 second

6. **emphasis-hit.mp3**
   - Used: Emphasis moments (3.5s, 25s, 35s)
   - Style: Subtle but noticeable hit
   - Duration: ~0.3-0.5 seconds

7. **power-hit.mp3**
   - Used: CTA emphasis (36.5s, 43s)
   - Style: Stronger hit for CTA moments
   - Duration: ~0.3-0.5 seconds

**Recommended Sources:**
- Freesound.org (free, requires attribution)
- Zapsplat (free with account)
- Adobe Stock (paid)
- Epidemic Sound (paid, includes SFX)

## Audio Mixing Guidelines

The video uses a three-layer audio system:

1. **Voiceover** (75% volume)
   - Primary audio track
   - Constant volume throughout
   - Located at: `public/voiceover.mp3`

2. **Background Music** (0-25% volume)
   - Fades in over first 1 second
   - Sustains at 25% volume
   - Fades out over last 0.5 seconds

3. **Sound Effects** (12-20% volume)
   - Base level: 12% volume
   - Emphasis moments: 20% volume
   - Precise timing as defined in `audioConfig.ts`

## Testing Audio

After adding audio files:

1. Test in Remotion Studio:
   ```bash
   pnpm remotion:studio
   ```

2. Verify:
   - Voiceover is clear and prominent
   - Music doesn't overpower voiceover
   - Sound effects are audible but not distracting
   - All timing aligns with visual elements

3. Adjust volumes in `app/remotion/lib/audioConfig.ts` if needed

## Notes

- All audio files should be optimized for web (compressed but high quality)
- Files should be normalized to prevent clipping
- Consider using MP3 format for smaller file sizes
- Ensure all files are properly licensed for commercial use
