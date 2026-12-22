import React from "react";
import { AbsoluteFill, Sequence, interpolate, useCurrentFrame } from "remotion";
import { OpeningScene } from "./scenes/OpeningScene";
import { UploadScene } from "./scenes/UploadScene";
import { SimulationScene } from "./scenes/SimulationScene";
import { MetricsScene } from "./scenes/MetricsScene";
import { TradingPlanScene } from "./scenes/TradingPlanScene";
import { CTAScene } from "./scenes/CTAScene";
import { AudioLayers } from "./components/AudioLayers";

/**
 * AlphaSolver Promotional Video
 * 
 * Total Duration: 45 seconds (1350 frames @ 30fps)
 * 
 * Scene Breakdown:
 * 1. Opening/Hook (0-5s, frames 0-150) - Logo + hook text
 * 2. Upload CSV (5-12s, frames 150-360) - Prop firms + platforms
 * 3. Run Simulation (12-18s, frames 360-540) - Progress + particles
 * 4. Results Display (18-26s, frames 540-780) - Metrics + equity chart
 * 5. Trading Plan (26-36s, frames 780-1080) - Strategies + clusters
 * 6. CTA (36-45s, frames 1080-1350) - Stop guessing, start winning
 */
export const PromoVideo: React.FC = () => {
	const frame = useCurrentFrame();
	
	return (
		<AbsoluteFill
			style={{
				background: "#0a0a0f",
			}}
		>
			{/* All audio layers: voiceover, music, and sound effects */}
			<AudioLayers />
			
			{/* Scene 1: Opening/Hook - 5 seconds */}
			<Sequence from={0} durationInFrames={150}>
				<SceneTransition frame={frame} sceneStart={0} sceneDuration={150}>
					<OpeningScene />
				</SceneTransition>
			</Sequence>
			
			{/* Scene 2: Upload CSV - 7 seconds */}
			<Sequence from={150} durationInFrames={210}>
				<SceneTransition frame={frame} sceneStart={150} sceneDuration={210}>
					<UploadScene />
				</SceneTransition>
			</Sequence>
			
			{/* Scene 3: Run Simulation - 6 seconds */}
			<Sequence from={360} durationInFrames={180}>
				<SceneTransition frame={frame} sceneStart={360} sceneDuration={180}>
					<SimulationScene />
				</SceneTransition>
			</Sequence>
			
			{/* Scene 4: Results Display - 8 seconds */}
			<Sequence from={540} durationInFrames={240}>
				<SceneTransition frame={frame} sceneStart={540} sceneDuration={240}>
					<MetricsScene />
				</SceneTransition>
			</Sequence>
			
			{/* Scene 5: Trading Plan - 10 seconds */}
			<Sequence from={780} durationInFrames={300}>
				<SceneTransition frame={frame} sceneStart={780} sceneDuration={300}>
					<TradingPlanScene />
				</SceneTransition>
			</Sequence>
			
			{/* Scene 6: CTA - 9 seconds */}
			<Sequence from={1080} durationInFrames={270}>
				<SceneTransition frame={frame} sceneStart={1080} sceneDuration={270}>
					<CTAScene />
				</SceneTransition>
			</Sequence>
		</AbsoluteFill>
	);
};

/**
 * Wrapper component for smooth scene transitions
 */
const SceneTransition: React.FC<{
	children: React.ReactNode;
	frame: number;
	sceneStart: number;
	sceneDuration: number;
}> = ({ children, frame, sceneStart, sceneDuration }) => {
	const localFrame = frame - sceneStart;
	const sceneEnd = sceneStart + sceneDuration;
	
	// Fade in at the start
	const fadeIn = interpolate(localFrame, [0, 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Fade out at the end
	const fadeOut = interpolate(frame, [sceneEnd - 15, sceneEnd], [1, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const opacity = Math.min(fadeIn, fadeOut);
	
	return (
		<AbsoluteFill style={{ opacity }}>
			{children}
		</AbsoluteFill>
	);
};
