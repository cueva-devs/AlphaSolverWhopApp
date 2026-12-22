import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring } from "remotion";
import { EquityPath } from "../components/EquityPath";
import { sampleEquityPaths } from "../data/sampleData";

export const ChartsScene: React.FC = () => {
	const frame = useCurrentFrame();
	const width = 1000;
	const height = 700;
	const initialBalance = 50000;
	
	// Dynamic zoom and pan effect
	const zoom = interpolate(frame, [0, 60, 120, 180], [0.8, 1, 1, 1.1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const panX = interpolate(frame, [0, 60, 120, 180], [0, 0, 0, -50], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const sceneOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Faster path animations - all appear simultaneously with slight stagger
	const path1Start = 0;
	const path2Start = 8;
	const path3Start = 16;
	const path4Start = 24;
	const path5Start = 32;
	
	// Title animation
	const titleOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const titleY = interpolate(frame, [0, 15], [-20, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	return (
		<AbsoluteFill
			style={{
				background: "linear-gradient(135deg, #0a0a0f 0%, #0f1117 50%, #141820 100%)",
				opacity: sceneOpacity,
				display: "flex",
				flexDirection: "column",
				alignItems: "center",
				justifyContent: "center",
				padding: "40px",
				position: "relative",
				overflow: "hidden",
			}}
		>
			{/* Animated background glow */}
			<div
				style={{
					position: "absolute",
					top: "20%",
					left: "50%",
					transform: "translateX(-50%)",
					width: "600px",
					height: "600px",
					background: "radial-gradient(circle, rgba(34, 197, 94, 0.1) 0%, transparent 70%)",
					filter: "blur(60px)",
					opacity: interpolate(frame, [0, 60], [0, 0.6], {
						extrapolateRight: "clamp",
						extrapolateLeft: "clamp",
					}),
				}}
			/>
			
			<div
				style={{
					opacity: titleOpacity,
					transform: `translateY(${titleY}px)`,
					fontSize: "48px",
					fontWeight: "700",
					color: "#f4f4f5",
					marginBottom: "40px",
					textAlign: "center",
					zIndex: 10,
				}}
			>
				10,000+ Simulated Paths
			</div>
			
			<div
				style={{
					position: "relative",
					width,
					height,
					background: "#12161e",
					border: "2px solid #1e2432",
					borderRadius: "20px",
					padding: "32px",
					boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
					transform: `scale(${zoom}) translateX(${panX}px)`,
					transformOrigin: "center center",
					transition: "transform 0.3s ease",
				}}
			>
				{/* Grid lines with animation */}
				<svg width={width} height={height} style={{ position: "absolute", top: 0, left: 0 }}>
					{/* Animated grid lines */}
					{[0, 0.25, 0.5, 0.75, 1].map((ratio) => {
						const lineOpacity = interpolate(frame, [0, 30], [0, 0.3], {
							extrapolateRight: "clamp",
							extrapolateLeft: "clamp",
						});
						return (
							<g key={`grid-${ratio}`}>
								<line
									x1={0}
									y1={ratio * height}
									x2={width}
									y2={ratio * height}
									stroke="#1e2432"
									strokeWidth={1}
									opacity={lineOpacity}
								/>
								<line
									x1={ratio * width}
									y1={0}
									x2={ratio * width}
									y2={height}
									stroke="#1e2432"
									strokeWidth={1}
									opacity={lineOpacity}
								/>
							</g>
						);
					})}
					{/* Reference line */}
					<line
						x1={0}
						y1={height / 2}
						x2={width}
						y2={height / 2}
						stroke="#52525b"
						strokeWidth={2}
						strokeDasharray="8 8"
						opacity={interpolate(frame, [0, 30], [0, 0.4], {
							extrapolateRight: "clamp",
							extrapolateLeft: "clamp",
						})}
					/>
				</svg>
				
				{/* Equity paths with faster animations */}
				<EquityPath
					path={sampleEquityPaths[0].path}
					color={sampleEquityPaths[0].color}
					startFrame={path1Start}
					duration={60}
					width={width - 64}
					height={height - 64}
					initialBalance={initialBalance}
				/>
				<EquityPath
					path={sampleEquityPaths[1].path}
					color={sampleEquityPaths[1].color}
					startFrame={path2Start}
					duration={60}
					width={width - 64}
					height={height - 64}
					initialBalance={initialBalance}
				/>
				<EquityPath
					path={sampleEquityPaths[2].path}
					color={sampleEquityPaths[2].color}
					startFrame={path3Start}
					duration={60}
					width={width - 64}
					height={height - 64}
					initialBalance={initialBalance}
				/>
				<EquityPath
					path={sampleEquityPaths[3].path}
					color={sampleEquityPaths[3].color}
					startFrame={path4Start}
					duration={60}
					width={width - 64}
					height={height - 64}
					initialBalance={initialBalance}
				/>
				<EquityPath
					path={sampleEquityPaths[4].path}
					color={sampleEquityPaths[4].color}
					startFrame={path5Start}
					duration={60}
					width={width - 64}
					height={height - 64}
					initialBalance={initialBalance}
				/>
				
				{/* Stats overlay */}
				<div
					style={{
						position: "absolute",
						top: "24px",
						left: "24px",
						background: "rgba(10, 10, 15, 0.9)",
						backdropFilter: "blur(10px)",
						border: "1px solid #1e2432",
						borderRadius: "12px",
						padding: "16px 20px",
						display: "flex",
						gap: "24px",
						opacity: interpolate(frame, [60, 90], [0, 1], {
							extrapolateRight: "clamp",
							extrapolateLeft: "clamp",
						}),
					}}
				>
					<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
						<div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#22c55e" }} />
						<span style={{ fontSize: "14px", color: "#a1a1aa" }}>68.5% Pass</span>
					</div>
					<div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
						<div style={{ width: "12px", height: "12px", borderRadius: "50%", background: "#ef4444" }} />
						<span style={{ fontSize: "14px", color: "#a1a1aa" }}>31.5% Fail</span>
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
