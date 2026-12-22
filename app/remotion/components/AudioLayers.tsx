import React from "react";
import { Audio } from "@remotion/media";
import { Sequence, staticFile } from "remotion";
import { AUDIO_VOLUMES } from "../lib/audioConfig";

/**
 * AudioLayers component manages all audio tracks for the promotional video
 *
 * Voiceover uses separate scene files for per-scene speed and effects in Studio.
 * Background music and SFX are omitted until assets exist under public/audio/
 * (add files and restore tracks in audioConfig + here when ready).
 */
export const AudioLayers: React.FC = () => {
	return (
		<>
			{/* Voiceover - Separate audio files for each scene with precise timing */}
			{/* Scene 1: Starts at frame 30 (1 second delay), 4 seconds duration */}
			<Sequence from={30} durationInFrames={120}>
				<Audio
					src={staticFile("voiceover-scene-1.mp3")}
					volume={AUDIO_VOLUMES.voiceover}
					playbackRate={1.02}
				/>
			</Sequence>

			{/* Scene 2: Starts at frame 150 (5 seconds), 7 seconds duration */}
			<Sequence from={150} durationInFrames={210}>
				<Audio
					src={staticFile("voiceover-scene-2.mp3")}
					volume={AUDIO_VOLUMES.voiceover}
					playbackRate={1.02}
				/>
			</Sequence>

			{/* Scene 3: Starts at frame 360 (12 seconds), 6 seconds duration */}
			<Sequence from={360} durationInFrames={180}>
				<Audio
					src={staticFile("voiceover-scene-3.mp3")}
					volume={AUDIO_VOLUMES.voiceover}
					playbackRate={1.02}
				/>
			</Sequence>

			{/* Scene 4: Starts at frame 540 (18 seconds), 8 seconds duration */}
			<Sequence from={540} durationInFrames={240}>
				<Audio
					src={staticFile("voiceover-scene-4.mp3")}
					volume={AUDIO_VOLUMES.voiceover}
					playbackRate={1.02}
				/>
			</Sequence>

			{/* Scene 5: Starts at frame 780 (26 seconds), 10 seconds duration */}
			<Sequence from={780} durationInFrames={300}>
				<Audio
					src={staticFile("voiceover-scene-5.mp3")}
					volume={AUDIO_VOLUMES.voiceover}
					playbackRate={1.02}
				/>
			</Sequence>

			{/* Scene 6: Starts at frame 1080 (36 seconds), 9 seconds duration */}
			<Sequence from={1080} durationInFrames={270}>
				<Audio
					src={staticFile("voiceover-scene-6.mp3")}
					volume={AUDIO_VOLUMES.voiceover}
					playbackRate={1.02}
				/>
			</Sequence>
		</>
	);
};
