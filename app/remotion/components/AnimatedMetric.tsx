import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface AnimatedMetricProps {
	label: string;
	value: number;
	suffix?: string;
	prefix?: string;
	decimals?: number;
	startFrame?: number;
	duration?: number;
	color?: string;
	positive?: boolean;
}

export const AnimatedMetric: React.FC<AnimatedMetricProps> = ({
	label,
	value,
	suffix = "",
	prefix = "",
	decimals = 0,
	startFrame = 0,
	duration = 30,
	color = "#f4f4f5",
	positive = false,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	const animationProgress = interpolate(
		frame,
		[startFrame, startFrame + duration],
		[0, 1],
		{
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		}
	);
	
	const animatedValue = value * animationProgress;
	const opacity = interpolate(
		frame,
		[startFrame, startFrame + duration / 2],
		[0, 1],
		{
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		}
	);
	
	const yOffset = interpolate(
		frame,
		[startFrame, startFrame + duration / 2],
		[20, 0],
		{
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		}
	);
	
	const displayValue = decimals > 0 
		? animatedValue.toFixed(decimals)
		: Math.floor(animatedValue).toLocaleString();
	
	const metricColor = positive ? "#22c55e" : color;
	
	return (
		<div
			style={{
				opacity,
				transform: `translateY(${yOffset}px)`,
				display: "flex",
				flexDirection: "column",
				gap: "8px",
				padding: "24px",
				background: "linear-gradient(135deg, #12161e 0%, #1a1f2e 100%)",
				border: `1px solid ${positive ? "rgba(34, 197, 94, 0.3)" : "#1e2432"}`,
				borderRadius: "12px",
				minWidth: "200px",
			}}
		>
			<div
				style={{
					fontSize: "11px",
					fontWeight: "500",
					textTransform: "uppercase",
					letterSpacing: "0.05em",
					color: "#52525b",
				}}
			>
				{label}
			</div>
			<div
				style={{
					fontSize: "36px",
					fontWeight: "600",
					color: metricColor,
					fontFamily: "'JetBrains Mono', ui-monospace, monospace",
					textShadow: positive ? "0 0 20px rgba(34, 197, 94, 0.3)" : "none",
				}}
			>
				{prefix}{displayValue}{suffix}
			</div>
		</div>
	);
};
