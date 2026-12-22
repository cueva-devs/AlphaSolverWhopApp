import React from "react";
import { AbsoluteFill, Img, staticFile, interpolate, useCurrentFrame, spring } from "remotion";

interface LogoProps {
	scale?: number;
	opacity?: number;
	showText?: boolean;
	animated?: boolean;
}

export const Logo: React.FC<LogoProps> = ({ 
	scale = 1, 
	opacity = 1, 
	showText = true,
	animated = false 
}) => {
	const frame = useCurrentFrame();
	
	// Animated glow effect
	const glowIntensity = animated 
		? interpolate(Math.sin(frame * 0.1), [-1, 1], [0.3, 0.6])
		: 0.4;
	
	return (
		<div
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				opacity,
				transform: `scale(${scale})`,
				gap: "16px",
			}}
		>
			{/* Logo Image */}
			<div
				style={{
					position: "relative",
					width: "200px",
					height: "200px",
				}}
			>
				{/* Glow effect behind logo */}
				<div
					style={{
						position: "absolute",
						inset: "-20px",
						background: `radial-gradient(circle, rgba(0, 210, 255, ${glowIntensity}) 0%, rgba(59, 130, 246, ${glowIntensity * 0.5}) 40%, transparent 70%)`,
						filter: "blur(30px)",
						borderRadius: "50%",
					}}
				/>
				<Img
					src={staticFile("logo.png")}
					style={{
						width: "100%",
						height: "100%",
						objectFit: "contain",
						position: "relative",
						zIndex: 1,
						filter: `drop-shadow(0 0 20px rgba(0, 210, 255, ${glowIntensity}))`,
					}}
				/>
			</div>
			
			{/* Text below logo (optional) */}
			{showText && (
				<div
					style={{
						fontSize: "24px",
						fontWeight: "600",
						color: "#00d4ff",
						textShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
						letterSpacing: "0.1em",
						fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
					}}
				>
					ALPHASOLVER
				</div>
			)}
		</div>
	);
};

/**
 * Animated logo entrance for opening scenes
 */
export const AnimatedLogo: React.FC<{ startFrame?: number }> = ({ startFrame = 0 }) => {
	const frame = useCurrentFrame();
	const adjustedFrame = Math.max(0, frame - startFrame);
	
	const logoScale = spring({
		frame: adjustedFrame,
		fps: 30,
		config: { damping: 12, stiffness: 100 },
		from: 0.5,
		to: 1,
	});
	
	const logoOpacity = interpolate(adjustedFrame, [0, 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const logoY = interpolate(adjustedFrame, [0, 20], [30, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	return (
		<div
			style={{
				transform: `translateY(${logoY}px) scale(${logoScale})`,
				opacity: logoOpacity,
			}}
		>
			<Logo animated showText={false} />
		</div>
	);
};
