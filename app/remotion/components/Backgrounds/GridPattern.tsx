import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";

interface GridPatternProps {
	color?: string;
	opacity?: number;
	spacing?: number;
	perspective?: boolean;
}

/**
 * Animated grid pattern background with 3D perspective
 * Creates depth and visual interest without being distracting
 */
export const GridPattern: React.FC<GridPatternProps> = ({
	color = "#1e2432",
	opacity = 0.4,
	spacing = 60,
	perspective = true,
}) => {
	const frame = useCurrentFrame();
	
	// Animated grid offset
	const offsetX = interpolate(frame, [0, 1000], [0, spacing], {
		extrapolateRight: "extend",
		extrapolateLeft: "clamp",
	}) % spacing;
	
	const offsetY = interpolate(frame, [0, 1000], [0, spacing], {
		extrapolateRight: "extend",
		extrapolateLeft: "clamp",
	}) % spacing;
	
	// Perspective transform
	const perspectiveTransform = perspective
		? `perspective(1200px) rotateX(${Math.sin(frame * 0.01) * 2}deg) rotateY(${Math.cos(frame * 0.015) * 2}deg)`
		: "none";
	
	return (
		<AbsoluteFill
			style={{
				background: "#0a0a0f",
				overflow: "hidden",
			}}
		>
			<svg
				width="100%"
				height="100%"
				style={{
					position: "absolute",
					opacity,
					transform: perspectiveTransform,
					transformOrigin: "center center",
				}}
			>
				<defs>
					<pattern
						id="grid"
						width={spacing}
						height={spacing}
						patternUnits="userSpaceOnUse"
					>
						<path
							d={`M ${spacing} 0 L 0 0 0 ${spacing}`}
							fill="none"
							stroke={color}
							strokeWidth="1"
							opacity={0.3}
						/>
					</pattern>
				</defs>
				<rect
					width="100%"
					height="100%"
					fill="url(#grid)"
					style={{
						transform: `translate(${offsetX}px, ${offsetY}px)`,
					}}
				/>
			</svg>
			
			{/* Depth lines */}
			{perspective && (
				<>
					{[0, 1, 2, 3, 4].map((i) => {
						const depth = i * 0.2;
						const scale = 1 + depth;
						const yPos = 50 + (i - 2) * 15;
						
						return (
							<div
								key={i}
								style={{
									position: "absolute",
									left: 0,
									right: 0,
									top: `${yPos}%`,
									height: "1px",
									background: `linear-gradient(90deg, transparent 0%, ${color} 20%, ${color} 80%, transparent 100%)`,
									opacity: opacity * (1 - depth * 0.3),
									transform: `scaleX(${scale})`,
									transformOrigin: "center center",
								}}
							/>
						);
					})}
				</>
			)}
		</AbsoluteFill>
	);
};
