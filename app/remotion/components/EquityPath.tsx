import React from "react";
import { interpolate, useCurrentFrame, useVideoConfig } from "remotion";

interface EquityPathProps {
	path: number[];
	color: string;
	startFrame?: number;
	duration?: number;
	width: number;
	height: number;
	initialBalance: number;
}

export const EquityPath: React.FC<EquityPathProps> = ({
	path,
	color,
	startFrame = 0,
	duration = 60,
	width,
	height,
	initialBalance,
}) => {
	const frame = useCurrentFrame();
	const { fps } = useVideoConfig();
	
	// Calculate animation progress
	const progress = interpolate(
		frame,
		[startFrame, startFrame + duration],
		[0, 1],
		{
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		}
	);
	
	// Calculate how many points to show
	const totalPoints = path.length;
	const pointsToShow = Math.floor(progress * totalPoints);
	const visiblePath = path.slice(0, pointsToShow);
	
	// Calculate min/max for scaling
	const minValue = Math.min(...path, initialBalance - 2000);
	const maxValue = Math.max(...path, initialBalance + 3500);
	const range = maxValue - minValue;
	
	// Convert to SVG path
	const pathData = visiblePath
		.map((value, index) => {
			const x = (index / (totalPoints - 1)) * width;
			const y = height - ((value - minValue) / range) * height;
			return `${index === 0 ? "M" : "L"} ${x} ${y}`;
		})
		.join(" ");
	
	// Calculate stroke dash for drawing animation
	const pathLength = visiblePath.reduce((acc, _, i) => {
		if (i === 0) return 0;
		const prevX = ((i - 1) / (totalPoints - 1)) * width;
		const prevY = height - ((visiblePath[i - 1] - minValue) / range) * height;
		const currX = (i / (totalPoints - 1)) * width;
		const currY = height - ((visiblePath[i] - minValue) / range) * height;
		const dx = currX - prevX;
		const dy = currY - prevY;
		return acc + Math.sqrt(dx * dx + dy * dy);
	}, 0);
	
	const strokeDashoffset = pathLength * (1 - progress);
	
	return (
		<svg
			width={width}
			height={height}
			style={{
				position: "absolute",
				top: 0,
				left: 0,
			}}
		>
			<defs>
				<linearGradient id={`gradient-${color}`} x1="0%" y1="0%" x2="0%" y2="100%">
					<stop offset="0%" stopColor={color} stopOpacity={0.8} />
					<stop offset="100%" stopColor={color} stopOpacity={0.1} />
				</linearGradient>
			</defs>
			{visiblePath.length > 1 && (
				<>
					{/* Filled area under curve */}
					<path
						d={`${pathData} L ${((visiblePath.length - 1) / (totalPoints - 1)) * width} ${height} L 0 ${height} Z`}
						fill={`url(#gradient-${color})`}
						opacity={0.2}
					/>
					{/* Main path */}
					<path
						d={pathData}
						stroke={color}
						strokeWidth={2}
						fill="none"
						strokeLinecap="round"
						strokeLinejoin="round"
						strokeDasharray={pathLength}
						strokeDashoffset={strokeDashoffset}
						style={{
							filter: `drop-shadow(0 0 4px ${color})`,
						}}
					/>
				</>
			)}
		</svg>
	);
};
