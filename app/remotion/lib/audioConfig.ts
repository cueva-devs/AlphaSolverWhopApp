/**
 * Audio configuration for AlphaSolver promotional video
 * 
 * Defines timing, volume, and placement for all audio layers:
 * - Voiceover (primary)
 * - Background Music (supporting)
 * - Sound Effects (accent)
 */

export const FPS = 30;

/**
 * Volume levels (0-1 scale)
 */
export const AUDIO_VOLUMES = {
	voiceover: 0.75, // Primary audio - constant
	music: {
		min: 0.0,
		max: 0.25, // Supporting audio - dynamic
	},
	sfx: {
		base: 0.12, // Base level for most SFX
		emphasis: 0.20, // Peak level for emphasis hits
	},
} as const;

/**
 * Background music timing and fade configuration
 */
export const MUSIC_CONFIG = {
	src: "audio/background-music.mp3",
	startFrame: 0,
	fadeInFrames: 30, // 1 second fade in
	fadeOutStartFrame: 1320, // Start fade out at 44 seconds (44 * 30 = 1320)
	fadeOutFrames: 15, // 0.5 second fade out
	totalFrames: 1350, // 45 seconds total
} as const;

/**
 * Sound effect definitions with precise timing
 */
export interface SoundEffect {
	name: string;
	src: string;
	startFrame: number; // Frame when SFX should play
	durationFrames?: number; // Optional: trim SFX if needed
	volume: number; // 0-1, typically 0.12 (base) or 0.20 (emphasis)
}

export const SOUND_EFFECTS: SoundEffect[] = [
	// Scene 1 (0-5s): Opening
	{
		name: "impact-whoosh",
		src: "audio/sfx/impact-whoosh.mp3",
		startFrame: 6, // 0.2s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "emphasis-hit-opening",
		src: "audio/sfx/emphasis-hit.mp3",
		startFrame: 105, // 3.5s
		volume: AUDIO_VOLUMES.sfx.emphasis,
	},

	// Scene 2 (5-12s): Upload
	{
		name: "ui-click",
		src: "audio/sfx/ui-click.mp3",
		startFrame: 165, // 5.5s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "success-chime-upload",
		src: "audio/sfx/success-chime.mp3",
		startFrame: 330, // 11s
		volume: AUDIO_VOLUMES.sfx.base,
	},

	// Scene 3 (12-18s): Simulation
	{
		name: "processing-tech",
		src: "audio/sfx/processing-tech.mp3",
		startFrame: 375, // 12.5s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "completion-sound",
		src: "audio/sfx/success-chime.mp3",
		startFrame: 510, // 17s
		volume: AUDIO_VOLUMES.sfx.base,
	},

	// Scene 4 (18-26s): Results
	{
		name: "metric-reveal",
		src: "audio/sfx/metric-reveal.mp3",
		startFrame: 555, // 18.5s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "success-chime-roi",
		src: "audio/sfx/success-chime.mp3",
		startFrame: 660, // 22s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "emphasis-hit-results",
		src: "audio/sfx/emphasis-hit.mp3",
		startFrame: 750, // 25s
		volume: AUDIO_VOLUMES.sfx.emphasis,
	},

	// Scene 5 (26-36s): Trading Plans
	{
		name: "transition-whoosh",
		src: "audio/sfx/impact-whoosh.mp3",
		startFrame: 795, // 26.5s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "ui-click-plan",
		src: "audio/sfx/ui-click.mp3",
		startFrame: 960, // 32s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "emphasis-hit-plans",
		src: "audio/sfx/emphasis-hit.mp3",
		startFrame: 1050, // 35s
		volume: AUDIO_VOLUMES.sfx.emphasis,
	},

	// Scene 6 (36-45s): CTA
	{
		name: "power-hit-cta",
		src: "audio/sfx/power-hit.mp3",
		startFrame: 1095, // 36.5s
		volume: AUDIO_VOLUMES.sfx.emphasis,
	},
	{
		name: "build-up-sound",
		src: "audio/sfx/processing-tech.mp3",
		startFrame: 1200, // 40s
		volume: AUDIO_VOLUMES.sfx.base,
	},
	{
		name: "final-emphasis-hit",
		src: "audio/sfx/power-hit.mp3",
		startFrame: 1290, // 43s
		volume: AUDIO_VOLUMES.sfx.emphasis,
	},
];

/**
 * Helper function to convert seconds to frames
 */
export function secondsToFrames(seconds: number): number {
	return Math.round(seconds * FPS);
}

/**
 * Helper function to convert frames to seconds
 */
export function framesToSeconds(frames: number): number {
	return frames / FPS;
}
