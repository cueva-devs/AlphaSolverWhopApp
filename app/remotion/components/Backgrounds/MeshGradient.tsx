import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface MeshGradientProps {
	colors?: string[];
	intensity?: number;
}

/**
 * Sophisticated mesh gradient background with animated noise texture
 * Replaces lazy linear gradients with dynamic, professional backgrounds
 */
export const MeshGradient: React.FC<MeshGradientProps> = ({
	colors = ["#0a0a0f", "#0f1117", "#141820", "#1a1f2e"],
	intensity = 0.3,
}) => {
	const frame = useCurrentFrame();
	
	// Animated noise offset
	const noiseOffset = interpolate(frame, [0, 1000], [0, 100], {
		extrapolateRight: "extend",
		extrapolateLeft: "clamp",
	}) % 100;
	
	// Subtle animation
	const animationPhase = Math.sin(frame * 0.02) * 0.1;
	
	// Convert intensity to opacity (0-1)
	const opacity1 = intensity * 0.6;
	const opacity2 = intensity * 0.4;
	
	// Helper to convert hex to rgba
	const hexToRgba = (hex: string, alpha: number) => {
		const r = parseInt(hex.slice(1, 3), 16);
		const g = parseInt(hex.slice(3, 5), 16);
		const b = parseInt(hex.slice(5, 7), 16);
		return `rgba(${r}, ${g}, ${b}, ${alpha})`;
	};
	
	return (
		<AbsoluteFill
			style={{
				background: `
					radial-gradient(circle at 20% 30%, ${hexToRgba(colors[1], opacity1)} 0%, transparent 60%),
					radial-gradient(circle at 80% 70%, ${hexToRgba(colors[2], opacity2)} 0%, transparent 60%),
					radial-gradient(circle at 50% 50%, ${colors[0]} 0%, ${colors[3]} 100%)
				`,
				position: "absolute",
				zIndex: 0,
			}}
		>
			{/* Animated noise texture overlay - more visible */}
			<svg
				width="100%"
				height="100%"
				style={{
					position: "absolute",
					opacity: 0.25,
					mixBlendMode: "overlay",
					zIndex: 0,
				}}
			>
				<defs>
					<filter id={`mesh-noise-${Math.floor(noiseOffset)}`}>
						<feTurbulence
							type="fractalNoise"
							baseFrequency="0.7"
							numOctaves="4"
							seed={Math.floor(noiseOffset)}
							result="turbulence"
						/>
						<feDisplacementMap
							in="SourceGraphic"
							in2="turbulence"
							scale="8"
						/>
					</filter>
				</defs>
				<rect width="100%" height="100%" filter={`url(#mesh-noise-${Math.floor(noiseOffset)})`} />
			</svg>
			
			{/* Additional depth layer with subtle pattern */}
			<div
				style={{
					position: "absolute",
					inset: 0,
					background: `
						repeating-linear-gradient(
							0deg,
							transparent,
							transparent 2px,
							rgba(0, 212, 255, 0.02) 2px,
							rgba(0, 212, 255, 0.02) 4px
						),
						repeating-linear-gradient(
							90deg,
							transparent,
							transparent 2px,
							rgba(0, 212, 255, 0.02) 2px,
							rgba(0, 212, 255, 0.02) 4px
						)
					`,
					opacity: 0.3,
					zIndex: 0,
				}}
			/>
			
			{/* Enhanced animated glow points - more visible */}
			{[0, 1, 2, 3].map((i) => {
				const angle = (frame * 0.008 + i * 1.57) % (Math.PI * 2);
				const radius = 250 + Math.sin(frame * 0.015 + i) * 80;
				const x = 50 + Math.cos(angle) * (radius / 10);
				const y = 50 + Math.sin(angle) * (radius / 10);
				const glowOpacity = 0.12 + Math.sin(frame * 0.02 + i) * 0.08;
				
				return (
					<div
						key={i}
						style={{
							position: "absolute",
							left: `${x}%`,
							top: `${y}%`,
							width: "500px",
							height: "500px",
							background: `radial-gradient(circle, rgba(0, 212, 255, ${glowOpacity}) 0%, rgba(59, 130, 246, ${glowOpacity * 0.5}) 30%, transparent 70%)`,
							filter: "blur(80px)",
							transform: "translate(-50%, -50%)",
							zIndex: 0,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};
