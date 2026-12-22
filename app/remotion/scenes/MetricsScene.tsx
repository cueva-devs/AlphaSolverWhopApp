import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring } from "remotion";
import { sampleSimulationResult } from "../data/sampleData";
import { MeshGradient, AnimatedNoise, Glassmorphism } from "../components/Backgrounds";
import { EnhancedEquityChart } from "../components/EnhancedEquityChart";
import { useSimulationData } from "../lib/useSimulationData";

export const MetricsScene: React.FC = () => {
	const frame = useCurrentFrame();
	const simulationData = useSimulationData();
	
	// Scene fade in
	const sceneOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Title animation
	const titleOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const titleY = interpolate(frame, [0, 25], [-30, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Chart animation progress
	const chartOpacity = interpolate(frame, [120, 150], [0, 1], {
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
				padding: "50px",
				position: "relative",
			}}
		>
			{/* Consistent background - Scene 4 (smooth transition) */}
			<MeshGradient intensity={0.70} />
			<AnimatedNoise intensity={0.16} />
			{/* Title with improved typography */}
			<div
				style={{
					opacity: titleOpacity,
					transform: `translateY(${titleY}px)`,
					fontSize: "52px",
					fontWeight: "700",
					color: "#f4f4f5",
					textAlign: "center",
					marginBottom: "48px",
					fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
					zIndex: 10,
					letterSpacing: "-0.02em",
				}}
			>
				See Your True Odds Instantly
			</div>
			
			{/* Main metrics grid with better spacing */}
			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(4, 1fr)",
					gap: "24px",
					marginBottom: "40px",
					width: "100%",
					maxWidth: "1000px",
					zIndex: 10,
				}}
			>
				<MetricCard
					label="Pass Rate"
					value={sampleSimulationResult.passProbability}
					suffix="%"
					delay={30}
					frame={frame}
					hero
					positive
				/>
				<MetricCard
					label="Expected Profit"
					value={sampleSimulationResult.expectedPayout}
					prefix="$"
					delay={50}
					frame={frame}
					positive
				/>
				<MetricCard
					label="ROI"
					value={sampleSimulationResult.expectedROI ?? 0}
					suffix="%"
					delay={70}
					frame={frame}
					positive
				/>
				<MetricCard
					label="Avg Attempts"
					value={sampleSimulationResult.expectedAttemptsToPass ?? 0}
					decimals={1}
					delay={90}
					frame={frame}
				/>
			</div>
			
			{/* Enhanced equity chart */}
			<div
				style={{
					opacity: chartOpacity,
					width: "100%",
					maxWidth: "1000px",
					zIndex: 10,
				}}
			>
				<EnhancedEquityChart
					result={simulationData}
					frame={frame}
					width={1000}
					height={380}
					initialBalance={50000}
				/>
			</div>
		</AbsoluteFill>
	);
};

/**
 * Animated metric card component
 */
interface MetricCardProps {
	label: string;
	value: number;
	prefix?: string;
	suffix?: string;
	decimals?: number;
	delay: number;
	frame: number;
	hero?: boolean;
	positive?: boolean;
}

const MetricCard: React.FC<MetricCardProps> = ({
	label,
	value,
	prefix = "",
	suffix = "",
	decimals = 0,
	delay,
	frame,
	hero,
	positive,
}) => {
	const cardOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const cardScale = spring({
		frame: Math.max(0, frame - delay),
		fps: 30,
		config: { damping: 12, stiffness: 200 },
		from: 0.8,
		to: 1,
	});
	
	// Animate the number counting up
	const animatedValue = interpolate(
		frame,
		[delay + 10, delay + 50],
		[0, value],
		{
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		}
	);
	
	const displayValue = decimals > 0 
		? animatedValue.toFixed(decimals)
		: Math.floor(animatedValue).toLocaleString();
	
	return (
		<div
			style={{
				opacity: cardOpacity,
				transform: `scale(${cardScale})`,
				background: hero
					? "linear-gradient(135deg, rgba(34, 197, 94, 0.15) 0%, rgba(34, 197, 94, 0.05) 100%)"
					: "linear-gradient(135deg, #12161e 0%, #1a1f2e 100%)",
				border: hero
					? "2px solid rgba(34, 197, 94, 0.4)"
					: "1px solid #1e2432",
				borderRadius: "16px",
				padding: "24px",
				textAlign: "center",
				boxShadow: hero
					? "0 0 40px rgba(34, 197, 94, 0.2)"
					: "0 4px 20px rgba(0, 0, 0, 0.2)",
			}}
		>
			<div
				style={{
					fontSize: "14px",
					fontWeight: "600",
					color: "#71717a",
					textTransform: "uppercase",
					letterSpacing: "0.08em",
					marginBottom: "8px",
					fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
				}}
			>
				{label}
			</div>
			<div
				style={{
					fontSize: hero ? "48px" : "40px",
					fontWeight: "800",
					fontFamily: "'JetBrains Mono', monospace",
					color: positive ? "#22c55e" : "#f4f4f5",
					textShadow: positive
						? "0 0 30px rgba(34, 197, 94, 0.4)"
						: "none",
				}}
			>
				{prefix}{displayValue}{suffix}
			</div>
		</div>
	);
};

