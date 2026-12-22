import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring, Img, staticFile } from "remotion";
import { MeshGradient, AnimatedNoise } from "../components/Backgrounds";

export const OpeningScene: React.FC = () => {
	const frame = useCurrentFrame();
	
	// Logo entrance animation
	const logoScale = spring({
		frame,
		fps: 30,
		config: { damping: 12, stiffness: 100 },
		from: 0.5,
		to: 1,
	});
	
	const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const logoY = interpolate(frame, [0, 30], [40, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Hook text animation
	const hookOpacity = interpolate(frame, [40, 60], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const hookY = interpolate(frame, [40, 70], [30, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Subtext animation
	const subOpacity = interpolate(frame, [70, 90], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Animated glow effect
	const glowIntensity = interpolate(
		Math.sin(frame * 0.08),
		[-1, 1],
		[0.3, 0.6]
	);
	
	return (
		<AbsoluteFill
			style={{
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				padding: "80px",
				position: "relative",
				overflow: "hidden",
			}}
		>
			{/* Consistent background - Scene 1 */}
			<MeshGradient intensity={0.75} />
			<AnimatedNoise intensity={0.18} />
			
			{/* Logo with enhanced spacing */}
			<div
				style={{
					opacity: logoOpacity,
					transform: `translateY(${logoY}px) scale(${logoScale})`,
					marginBottom: "48px",
					position: "relative",
					zIndex: 10,
				}}
			>
				{/* Logo glow */}
				<div
					style={{
						position: "absolute",
						inset: "-96px",
						background: `radial-gradient(circle, rgba(0, 210, 255, ${glowIntensity * 0.6}) 0%, transparent 70%)`,
						filter: "blur(72px)",
					}}
				/>
				<Img
					src={staticFile("logo.png")}
					style={{
						width: "432px",
						height: "432px",
						objectFit: "contain",
						position: "relative",
						filter: `drop-shadow(0 0 50px rgba(0, 210, 255, ${glowIntensity}))`,
					}}
				/>
			</div>
			
			{/* Hook text with improved typography */}
			<div
				style={{
					opacity: hookOpacity,
					transform: `translateY(${hookY}px)`,
					textAlign: "center",
					maxWidth: "900px",
					zIndex: 10,
				}}
			>
				<div
					style={{
						fontSize: "64px",
						fontWeight: "700",
						lineHeight: 1.15,
						marginBottom: "24px",
						fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
						background: "linear-gradient(135deg, #f4f4f5 0%, #d4d4d8 100%)",
						backgroundClip: "text",
						WebkitBackgroundClip: "text",
						WebkitTextFillColor: "transparent",
						letterSpacing: "-0.02em",
					}}
				>
					Find Your Edge
					<br />
					<span
						style={{
							background: "linear-gradient(135deg, #00d4ff 0%, #3b82f6 100%)",
							backgroundClip: "text",
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
						}}
					>
						Before You Risk Your Money
					</span>
				</div>
			</div>
			
			{/* Subtext with better spacing */}
			<div
				style={{
					opacity: subOpacity,
					fontSize: "26px",
					color: "#a1a1aa",
					textAlign: "center",
					maxWidth: "700px",
					letterSpacing: "0.02em",
					fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
					zIndex: 10,
					marginTop: "16px",
				}}
			>
				Monte Carlo simulation for prop traders
			</div>
		</AbsoluteFill>
	);
};
