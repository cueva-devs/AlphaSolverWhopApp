import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface CircuitPatternProps {
	color?: string;
	opacity?: number;
}

/**
 * Animated circuit board pattern background
 * Perfect for tech/data visualization scenes
 */
export const CircuitPattern: React.FC<CircuitPatternProps> = ({
	color = "#00d4ff",
	opacity = 0.15,
}) => {
	const frame = useCurrentFrame();
	
	// Animated pulse
	const pulse = interpolate(
		Math.sin(frame * 0.1),
		[-1, 1],
		[0.5, 1]
	);
	
	// Animated flow
	const flowOffset = interpolate(frame, [0, 200], [0, 100], {
		extrapolateRight: "extend",
		extrapolateLeft: "clamp",
	}) % 100;
	
	return (
		<AbsoluteFill
			style={{
				background: "#0a0a0f",
				position: "relative",
			}}
		>
			<svg width="100%" height="100%" style={{ opacity }}>
				<defs>
					<pattern id="circuit" x="0" y="0" width="200" height="200" patternUnits="userSpaceOnUse">
						{/* Circuit lines */}
						<path
							d="M 0 100 L 200 100 M 100 0 L 100 200 M 0 50 L 200 50 M 0 150 L 200 150 M 50 0 L 50 200 M 150 0 L 150 200"
							stroke={color}
							strokeWidth="1"
							opacity={0.2}
						/>
						{/* Nodes */}
						<circle cx="50" cy="50" r="2" fill={color} opacity={0.4} />
						<circle cx="150" cy="50" r="2" fill={color} opacity={0.4} />
						<circle cx="50" cy="150" r="2" fill={color} opacity={0.4} />
						<circle cx="150" cy="150" r="2" fill={color} opacity={0.4} />
						<circle cx="100" cy="100" r="3" fill={color} opacity={0.6} />
					</pattern>
					
					{/* Animated flow gradient */}
					<linearGradient id="flow" x1="0%" y1="0%" x2="100%" y2="100%">
						<stop offset={`${flowOffset % 100}%`} stopColor={color} stopOpacity="0" />
						<stop offset={`${(flowOffset + 20) % 100}%`} stopColor={color} stopOpacity={pulse * 0.5} />
						<stop offset={`${(flowOffset + 40) % 100}%`} stopColor={color} stopOpacity="0" />
					</linearGradient>
				</defs>
				
				<rect width="100%" height="100%" fill="url(#circuit)" />
				<rect width="100%" height="100%" fill="url(#flow)" />
			</svg>
			
			{/* Glowing nodes */}
			{[0, 1, 2, 3, 4, 5].map((i) => {
				const angle = (frame * 0.02 + i * 1.047) % (Math.PI * 2);
				const radius = 200;
				const x = 50 + Math.cos(angle) * radius * 0.01;
				const y = 50 + Math.sin(angle) * radius * 0.01;
				
				return (
					<div
						key={i}
						style={{
							position: "absolute",
							left: `${x}%`,
							top: `${y}%`,
							width: "8px",
							height: "8px",
							background: color,
							borderRadius: "50%",
							boxShadow: `0 0 ${10 * pulse}px ${color}`,
							transform: "translate(-50%, -50%)",
							opacity: pulse * 0.6,
						}}
					/>
				);
			})}
		</AbsoluteFill>
	);
};
