import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring, Img, staticFile } from "remotion";
import { MeshGradient, AnimatedNoise } from "../components/Backgrounds";

export const CTAScene: React.FC = () => {
	const frame = useCurrentFrame();
	
	// Scene fade in
	const sceneOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Logo animation
	const logoOpacity = interpolate(frame, [0, 30], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const logoScale = spring({
		frame,
		fps: 30,
		config: { damping: 12, stiffness: 100 },
		from: 0.7,
		to: 1,
	});
	
	// Main text animation
	const textOpacity = interpolate(frame, [40, 70], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const textY = interpolate(frame, [40, 70], [30, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// CTA button animation
	const ctaOpacity = interpolate(frame, [90, 120], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const ctaScale = spring({
		frame: Math.max(0, frame - 90),
		fps: 30,
		config: { damping: 12, stiffness: 150 },
		from: 0.8,
		to: 1,
	});
	
	// Button pulse effect
	const buttonPulse = interpolate(
		Math.sin(frame * 0.12),
		[-1, 1],
		[1, 1.03]
	);
	
	// Closing tagline animation
	const taglineOpacity = interpolate(frame, [150, 180], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Background glow animation
	const glowIntensity = interpolate(
		Math.sin(frame * 0.08),
		[-1, 1],
		[0.2, 0.4]
	);
	
	return (
		<AbsoluteFill
			style={{
				opacity: sceneOpacity,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				padding: "80px",
				position: "relative",
				overflow: "hidden",
			}}
		>
			{/* Consistent background - Scene 6 (strong finish, smooth transition) */}
			<MeshGradient intensity={0.74} />
			<AnimatedNoise intensity={0.19} />
			
			{/* Enhanced animated background glows */}
			<div
				style={{
					position: "absolute",
					width: "900px",
					height: "900px",
					background: `radial-gradient(circle, rgba(0, 210, 255, ${glowIntensity}) 0%, transparent 50%)`,
					filter: "blur(100px)",
					top: "20%",
					left: "50%",
					transform: "translate(-50%, -50%)",
				}}
			/>
			<div
				style={{
					position: "absolute",
					width: "700px",
					height: "700px",
					background: `radial-gradient(circle, rgba(34, 197, 94, ${glowIntensity * 0.6}) 0%, transparent 50%)`,
					filter: "blur(80px)",
					bottom: "10%",
					right: "10%",
				}}
			/>
			
			{/* Logo with enhanced styling */}
			<div
				style={{
					opacity: logoOpacity,
					transform: `scale(${logoScale})`,
					marginBottom: "50px",
					position: "relative",
					zIndex: 10,
				}}
			>
				{/* Logo glow */}
				<div
					style={{
						position: "absolute",
						inset: "-50px",
						background: `radial-gradient(circle, rgba(0, 210, 255, ${glowIntensity + 0.3}) 0%, transparent 70%)`,
						filter: "blur(50px)",
					}}
				/>
				<Img
					src={staticFile("logo.png")}
					style={{
						width: "160px",
						height: "160px",
						objectFit: "contain",
						position: "relative",
						filter: `drop-shadow(0 0 40px rgba(0, 210, 255, ${glowIntensity + 0.4}))`,
					}}
				/>
			</div>
			
			{/* Main headline with improved typography */}
			<div
				style={{
					opacity: textOpacity,
					transform: `translateY(${textY}px)`,
					textAlign: "center",
					marginBottom: "40px",
					position: "relative",
					zIndex: 10,
				}}
			>
				<div
					style={{
						fontSize: "68px",
						fontWeight: "700",
						lineHeight: 1.1,
						marginBottom: "20px",
						fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
						letterSpacing: "-0.03em",
					}}
				>
					<span
						style={{
							background: "linear-gradient(135deg, #f4f4f5 0%, #d4d4d8 100%)",
							backgroundClip: "text",
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
						}}
					>
						Stop Guessing.
					</span>
					<br />
					<span
						style={{
							background: "linear-gradient(135deg, #00d4ff 0%, #22c55e 100%)",
							backgroundClip: "text",
							WebkitBackgroundClip: "text",
							WebkitTextFillColor: "transparent",
						}}
					>
						Start Winning.
					</span>
				</div>
			</div>
			
			{/* CTA Button with enhanced styling */}
			<div
				style={{
					opacity: ctaOpacity,
					transform: `scale(${ctaScale * buttonPulse})`,
					position: "relative",
					zIndex: 10,
				}}
			>
				<div
					style={{
						background: "linear-gradient(135deg, #00d4ff 0%, #3b82f6 100%)",
						padding: "24px 56px",
						borderRadius: "18px",
						fontSize: "26px",
						fontWeight: "700",
						color: "#0a0a0f",
						boxShadow: "0 0 60px rgba(0, 210, 255, 0.6), 0 12px 50px rgba(0, 0, 0, 0.5)",
						cursor: "pointer",
						fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
						letterSpacing: "-0.01em",
					}}
				>
					Try Your Simulation Free →
				</div>
			</div>
			
			{/* Closing tagline with better spacing */}
			<div
				style={{
					opacity: taglineOpacity,
					marginTop: "40px",
					fontSize: "20px",
					color: "#71717a",
					textAlign: "center",
					position: "relative",
					zIndex: 10,
					fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
				}}
			>
				Know your odds before you risk your money
			</div>
		</AbsoluteFill>
	);
};
