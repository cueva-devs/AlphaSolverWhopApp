import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface SceneTransitionProps {
	children: React.ReactNode;
	transitionStart: number;
	transitionDuration?: number;
}

/**
 * Smooth transition wrapper for scenes
 * Adds fade and slight motion blur effect
 */
export const SceneTransition: React.FC<SceneTransitionProps> = ({
	children,
	transitionStart,
	transitionDuration = 15,
}) => {
	const frame = useCurrentFrame();
	
	// Fade in/out at scene boundaries
	const opacity = interpolate(
		frame,
		[transitionStart, transitionStart + transitionDuration, transitionStart + transitionDuration * 2],
		[0, 1, 1],
		{
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		}
	);
	
	// Subtle scale animation
	const scale = interpolate(
		frame,
		[transitionStart, transitionStart + transitionDuration],
		[0.98, 1],
		{
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		}
	);
	
	return (
		<AbsoluteFill
			style={{
				opacity,
				transform: `scale(${scale})`,
			}}
		>
			{children}
		</AbsoluteFill>
	);
};
