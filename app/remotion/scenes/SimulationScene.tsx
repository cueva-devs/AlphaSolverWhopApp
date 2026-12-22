import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring } from "remotion";
import { MeshGradient, AnimatedNoise } from "../components/Backgrounds";

export const SimulationScene: React.FC = () => {
	const frame = useCurrentFrame();
	
	// Scene fade in
	const sceneOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Progress bar animation
	const progress = interpolate(frame, [20, 140], [0, 100], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Simulation counter
	const simCount = Math.floor(interpolate(frame, [20, 140], [0, 10000], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	}));
	
	// Benefit text animation
	const benefitOpacity = interpolate(frame, [60, 90], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const benefitY = interpolate(frame, [60, 90], [20, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	return (
		<AbsoluteFill
			style={{
				opacity: sceneOpacity,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				padding: "60px",
				position: "relative",
				overflow: "hidden",
			}}
		>
			{/* Consistent background - Scene 3 (smooth transition) */}
			<MeshGradient intensity={0.71} />
			<AnimatedNoise intensity={0.17} />
			{/* Animated particles */}
			<Particles frame={frame} />
			
			{/* Title with improved typography */}
			<div
				style={{
					fontSize: "52px",
					fontWeight: "700",
					color: "#f4f4f5",
					textAlign: "center",
					marginBottom: "32px",
					zIndex: 10,
					fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
					letterSpacing: "-0.02em",
				}}
			>
				Running Monte Carlo Simulation
			</div>
			
			{/* Simulation count with larger size */}
			<div
				style={{
					fontSize: "88px",
					fontWeight: "800",
					fontFamily: "'JetBrains Mono', monospace",
					background: "linear-gradient(135deg, #00d4ff 0%, #3b82f6 100%)",
					backgroundClip: "text",
					WebkitBackgroundClip: "text",
					WebkitTextFillColor: "transparent",
					marginBottom: "12px",
					zIndex: 10,
					letterSpacing: "-0.02em",
				}}
			>
				{simCount.toLocaleString()}
			</div>
			
			<div
				style={{
					fontSize: "20px",
					color: "#71717a",
					marginBottom: "50px",
					zIndex: 10,
					letterSpacing: "0.05em",
					fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
				}}
			>
				simulations completed
			</div>
			
			{/* Progress bar with better styling */}
			<div
				style={{
					width: "600px",
					height: "10px",
					background: "#1e2432",
					borderRadius: "5px",
					overflow: "hidden",
					marginBottom: "70px",
					zIndex: 10,
					boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
				}}
			>
				<div
					style={{
						width: `${progress}%`,
						height: "100%",
						background: "linear-gradient(90deg, #00d4ff 0%, #22c55e 100%)",
						borderRadius: "4px",
						boxShadow: "0 0 20px rgba(0, 212, 255, 0.5)",
					}}
				/>
			</div>
			
			{/* Monte Carlo benefit text */}
			<div
				style={{
					opacity: benefitOpacity,
					transform: `translateY(${benefitY}px)`,
					textAlign: "center",
					maxWidth: "700px",
					zIndex: 10,
				}}
			>
				<div
					style={{
						fontSize: "20px",
						fontWeight: "500",
						color: "#a1a1aa",
						lineHeight: 1.6,
						fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
					}}
				>
					Stress-testing your strategy across thousands of market scenarios
				</div>
				<div
					style={{
						fontSize: "16px",
						color: "#52525b",
						marginTop: "12px",
						fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
					}}
				>
					Revealing the true probability of passing your challenge
				</div>
			</div>
		</AbsoluteFill>
	);
};

/**
 * Animated background particles - subtle and professional
 */
const Particles: React.FC<{ frame: number }> = ({ frame }) => {
	const particles = Array.from({ length: 15 }, (_, i) => ({
		id: i,
		x: (i * 137.5) % 100,
		speed: 0.3 + (i % 5) * 0.2,
		size: 2 + (i % 2),
		opacity: 0.05 + (i % 3) * 0.03,
	}));
	
	return (
		<div style={{ position: "absolute", inset: 0, overflow: "hidden" }}>
			{particles.map((p) => {
				const y = ((frame * p.speed) + p.id * 50) % 120 - 10;
				return (
					<div
						key={p.id}
						style={{
							position: "absolute",
							left: `${p.x}%`,
							top: `${y}%`,
							width: `${p.size}px`,
							height: `${p.size}px`,
							background: "#00d4ff",
							borderRadius: "50%",
							opacity: p.opacity,
						}}
					/>
				);
			})}
		</div>
	);
};
