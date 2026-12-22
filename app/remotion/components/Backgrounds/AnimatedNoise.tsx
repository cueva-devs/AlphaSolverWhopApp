import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface AnimatedNoiseProps {
	intensity?: number;
	speed?: number;
}

/**
 * Subtle animated noise texture overlay
 * Adds texture and depth without being distracting
 */
export const AnimatedNoise: React.FC<AnimatedNoiseProps> = ({
	intensity = 0.1,
	speed = 0.5,
}) => {
	const frame = useCurrentFrame();
	
	const noiseOffset = interpolate(frame, [0, 1000], [0, 100], {
		extrapolateRight: "extend",
		extrapolateLeft: "clamp",
	}) % 100;
	
	return (
		<AbsoluteFill
			style={{
				position: "absolute",
				opacity: intensity,
				mixBlendMode: "overlay",
				pointerEvents: "none",
			}}
		>
			<svg width="100%" height="100%">
				<defs>
					<filter id="noise-filter">
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.9"
							numOctaves="3"
							seed={Math.floor(noiseOffset * speed)}
						/>
						<feColorMatrix
							type="saturate"
							values="0"
						/>
					</filter>
				</defs>
				<rect width="100%" height="100%" filter="url(#noise-filter)" />
			</svg>
		</AbsoluteFill>
	);
};
