import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import type { SimulationResult } from "../../experiences/[experienceId]/types";
import { processEquityCurves } from "../lib/useSimulationData";

interface EnhancedEquityChartProps {
	result: SimulationResult;
	frame: number;
	width?: number;
	height?: number;
	initialBalance?: number;
}

/**
 * Enhanced equity chart matching landing page style
 * Uses real data from simulation results and smooth animations
 */
export const EnhancedEquityChart: React.FC<EnhancedEquityChartProps> = ({
	result,
	frame,
	width = 1000,
	height = 400,
	initialBalance = 50000,
}) => {
	const padding = { top: 40, right: 40, bottom: 60, left: 80 };
	const chartWidth = width - padding.left - padding.right;
	const chartHeight = height - padding.top - padding.bottom;
	
	// Process equity curves to get representative paths
	const paths = processEquityCurves(
		result.equityCurves || [],
		result.winningPathIndices,
		result.losingPathIndices,
		initialBalance
	);
	
	// Animation progress for path drawing
	const pathProgress = interpolate(frame, [0, 120], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Calculate domain for Y axis (PnL)
	const allValues = [
		...paths.fastPass,
		...paths.steadyPass,
		...paths.slowPass,
		...paths.earlyBust,
		...paths.lateBust,
		...paths.median,
	];
	const minPnL = Math.min(...allValues, -2500);
	const maxPnL = Math.max(...allValues, 3500);
	const range = maxPnL - minPnL;
	
	// Animated hover effect - moves across days after paths are drawn
	const hoverStartFrame = 120;
	const hoverProgress = interpolate(frame, [hoverStartFrame, hoverStartFrame + 180], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	const hoverDay = Math.floor(hoverProgress * 20);
	const hoverX = (hoverDay / 20) * chartWidth;
	
	// Get PnL value at hover position for median path
	const getPnLAtDay = (path: number[], day: number): number => {
		const dayIndex = Math.min(Math.floor((day / 20) * (path.length - 1)), path.length - 1);
		return path[dayIndex] || 0;
	};
	
	const hoverPnL = getPnLAtDay(paths.median, hoverDay);
	const hoverY = chartHeight - ((hoverPnL - minPnL) / range) * chartHeight;
	
	// Convert path to SVG coordinates
	const pathToSVG = (path: number[], color: string, strokeWidth: number, opacity: number = 1) => {
		const totalPoints = path.length;
		const visibleCount = Math.max(2, Math.floor(pathProgress * totalPoints));
		const visiblePath = path.slice(0, visibleCount);
		
		const points = visiblePath
			.map((pnl, i) => {
				const x = (i / (totalPoints - 1)) * chartWidth;
				const y = chartHeight - ((pnl - minPnL) / range) * chartHeight;
				return { x, y };
			});
		
		const d = points
			.map((p, i) => `${i === 0 ? "M" : "L"} ${p.x},${p.y}`)
			.join(" ");
		
		return (
			<path
				key={color}
				d={d}
				stroke={color}
				strokeWidth={strokeWidth}
				fill="none"
				opacity={opacity}
				strokeLinecap="round"
				strokeLinejoin="round"
				style={{
					filter: `drop-shadow(0 0 4px ${color}40)`,
				}}
			/>
		);
	};
	
	return (
		<div
			style={{
				background: "linear-gradient(135deg, rgba(18, 22, 30, 0.95) 0%, rgba(26, 31, 46, 0.95) 100%)",
				border: "1px solid rgba(30, 36, 50, 0.8)",
				borderRadius: "20px",
				overflow: "hidden",
				backdropFilter: "blur(10px)",
				boxShadow: "0 8px 32px rgba(0, 0, 0, 0.4)",
			}}
		>
			<svg width={width} height={height}>
				<defs>
					{/* Gradients matching landing page */}
					<linearGradient id="greenGradient" x1="0%" y1="0%" x2="100%" y2="0%">
						<stop offset="0%" stopColor="#22c55e" stopOpacity={1} />
						<stop offset="100%" stopColor="#4ade80" stopOpacity={1} />
					</linearGradient>
					<linearGradient id="redGradient" x1="0%" y1="0%" x2="100%" y2="0%">
						<stop offset="0%" stopColor="#ef4444" stopOpacity={1} />
						<stop offset="100%" stopColor="#f87171" stopOpacity={1} />
					</linearGradient>
					<linearGradient id="yellowGradient" x1="0%" y1="0%" x2="100%" y2="0%">
						<stop offset="0%" stopColor="#f59e0b" stopOpacity={1} />
						<stop offset="100%" stopColor="#fbbf24" stopOpacity={1} />
					</linearGradient>
					<filter id="glow">
						<feGaussianBlur stdDeviation="2" result="coloredBlur" />
						<feMerge>
							<feMergeNode in="coloredBlur" />
							<feMergeNode in="SourceGraphic" />
						</feMerge>
					</filter>
				</defs>
				
				<g transform={`translate(${padding.left}, ${padding.top})`}>
					{/* Grid lines */}
					{[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
						const y = ratio * chartHeight;
						const pnlValue = maxPnL - ratio * range;
						
						return (
							<g key={`grid-${ratio}`}>
								<line
									x1={0}
									y1={y}
									x2={chartWidth}
									y2={y}
									stroke="rgba(30, 36, 50, 0.6)"
									strokeWidth={1}
									strokeDasharray="3 3"
								/>
								<text
									x={-12}
									y={y + 4}
									textAnchor="end"
									fill="#71717a"
									fontSize={12}
									fontFamily="'JetBrains Mono', monospace"
								>
									${pnlValue >= 0 ? "+" : ""}{Math.round(pnlValue).toLocaleString()}
								</text>
							</g>
						);
					})}
					
					{/* Reference lines */}
					{/* Profit target */}
					<line
						x1={0}
						y1={chartHeight - ((3000 - minPnL) / range) * chartHeight}
						x2={chartWidth}
						y2={chartHeight - ((3000 - minPnL) / range) * chartHeight}
						stroke="#22c55e"
						strokeWidth={1.5}
						strokeDasharray="4 4"
						opacity={0.6}
					/>
					<text
						x={chartWidth + 8}
						y={chartHeight - ((3000 - minPnL) / range) * chartHeight + 4}
						fill="#22c55e"
						fontSize={11}
						fontFamily="'Inter', sans-serif"
						fontWeight="500"
					>
						+$3K Target
					</text>
					
					{/* Max drawdown */}
					<line
						x1={0}
						y1={chartHeight - ((-2000 - minPnL) / range) * chartHeight}
						x2={chartWidth}
						y2={chartHeight - ((-2000 - minPnL) / range) * chartHeight}
						stroke="#ef4444"
						strokeWidth={1.5}
						strokeDasharray="4 4"
						opacity={0.6}
					/>
					<text
						x={chartWidth + 8}
						y={chartHeight - ((-2000 - minPnL) / range) * chartHeight + 4}
						fill="#ef4444"
						fontSize={11}
						fontFamily="'Inter', sans-serif"
						fontWeight="500"
					>
						-$2K Limit
					</text>
					
					{/* Zero line */}
					<line
						x1={0}
						y1={chartHeight - ((0 - minPnL) / range) * chartHeight}
						x2={chartWidth}
						y2={chartHeight - ((0 - minPnL) / range) * chartHeight}
						stroke="#71717a"
						strokeWidth={1}
						opacity={0.3}
					/>
					
					{/* Equity paths */}
					{pathToSVG(paths.fastPass, "#22c55e", 2.5, 0.9)}
					{pathToSVG(paths.steadyPass, "#22c55e", 1.5, 0.6)}
					{pathToSVG(paths.slowPass, "#22c55e", 1, 0.35)}
					{pathToSVG(paths.earlyBust, "#ef4444", 2, 0.7)}
					{pathToSVG(paths.lateBust, "#ef4444", 1.5, 0.4)}
					{pathToSVG(paths.median, "#00d4ff", 2, 0.8)}
					
					{/* Animated hover line - moves across chart */}
					{frame >= hoverStartFrame && (
						<g>
							{/* Vertical hover line */}
							<line
								x1={hoverX}
								y1={0}
								x2={hoverX}
								y2={chartHeight}
								stroke="#00d4ff"
								strokeWidth={2}
								opacity={0.6}
								strokeDasharray="4 4"
							/>
							{/* Hover point on median line */}
							<circle
								cx={hoverX}
								cy={hoverY}
								r={6}
								fill="#00d4ff"
								stroke="#0a0a0f"
								strokeWidth={2}
								opacity={0.9}
								style={{
									filter: "drop-shadow(0 0 8px rgba(0, 212, 255, 0.8))",
								}}
							/>
							{/* Tooltip background */}
							<rect
								x={hoverX - 60}
								y={hoverY - 50}
								width={120}
								height={40}
								rx={8}
								fill="rgba(10, 10, 15, 0.95)"
								stroke="#00d4ff"
								strokeWidth={1}
								opacity={0.95}
								style={{
									filter: "drop-shadow(0 4px 12px rgba(0, 0, 0, 0.5))",
								}}
							/>
							{/* Tooltip text */}
							<text
								x={hoverX}
								y={hoverY - 30}
								textAnchor="middle"
								fill="#00d4ff"
								fontSize={12}
								fontWeight="600"
								fontFamily="'JetBrains Mono', monospace"
							>
								Day {hoverDay}
							</text>
							<text
								x={hoverX}
								y={hoverY - 12}
								textAnchor="middle"
								fill="#f4f4f5"
								fontSize={11}
								fontFamily="'JetBrains Mono', monospace"
							>
								{hoverPnL >= 0 ? "+" : ""}${Math.round(hoverPnL).toLocaleString()}
							</text>
						</g>
					)}
					
					{/* X-axis */}
					<line
						x1={0}
						y1={chartHeight}
						x2={chartWidth}
						y2={chartHeight}
						stroke="rgba(30, 36, 50, 0.8)"
						strokeWidth={1}
					/>
					
					{/* X-axis labels */}
					{[0, 5, 10, 15, 20].map((day) => {
						const x = (day / 20) * chartWidth;
						return (
							<g key={`x-label-${day}`}>
								<line
									x1={x}
									y1={chartHeight}
									x2={x}
									y2={chartHeight + 4}
									stroke="rgba(30, 36, 50, 0.8)"
									strokeWidth={1}
								/>
								<text
									x={x}
									y={chartHeight + 20}
									textAnchor="middle"
									fill="#71717a"
									fontSize={11}
									fontFamily="'Inter', sans-serif"
								>
									{day}
								</text>
							</g>
						);
					})}
					
					<text
						x={chartWidth / 2}
						y={chartHeight + 45}
						textAnchor="middle"
						fill="#71717a"
						fontSize={12}
						fontFamily="'Inter', sans-serif"
					>
						Days in Challenge
					</text>
				</g>
			</svg>
			
			{/* Legend */}
			<div
				style={{
					display: "flex",
					justifyContent: "center",
					gap: "32px",
					padding: "16px",
					borderTop: "1px solid rgba(30, 36, 50, 0.8)",
					background: "rgba(0, 0, 0, 0.2)",
				}}
			>
				<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
					<div style={{ width: "24px", height: "3px", background: "#22c55e", borderRadius: "2px" }} />
					<span style={{ fontSize: "13px", color: "#a1a1aa", fontFamily: "'Inter', sans-serif" }}>
						Pass ({(result.passProbability ?? 0).toFixed(1)}%)
					</span>
				</div>
				<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
					<div style={{ width: "24px", height: "3px", background: "#ef4444", borderRadius: "2px" }} />
					<span style={{ fontSize: "13px", color: "#a1a1aa", fontFamily: "'Inter', sans-serif" }}>
						Fail ({(result.failProbability ?? 0).toFixed(1)}%)
					</span>
				</div>
				<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
					<div
						style={{
							width: "24px",
							height: "2px",
							background: "#00d4ff",
							borderRadius: "2px",
							borderBottom: "2px dashed #00d4ff",
						}}
					/>
					<span style={{ fontSize: "13px", color: "#a1a1aa", fontFamily: "'Inter', sans-serif" }}>
						Median
					</span>
				</div>
			</div>
		</div>
	);
};
