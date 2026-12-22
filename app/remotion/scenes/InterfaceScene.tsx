import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring } from "remotion";

export const InterfaceScene: React.FC = () => {
	const frame = useCurrentFrame();
	
	// Smooth entrance with spring
	const scale = spring({
		frame,
		fps: 30,
		config: { damping: 15, stiffness: 200 },
		from: 0.85,
		to: 1,
	});
	
	const opacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Highlight animation for metrics
	const highlightProgress = interpolate(frame, [30, 60, 90, 120], [0, 1, 1, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	return (
		<AbsoluteFill
			style={{
				background: "linear-gradient(135deg, #0a0a0f 0%, #0f1117 50%, #141820 100%)",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "40px",
				opacity,
			}}
		>
			<div
				style={{
					transform: `scale(${scale})`,
					width: "100%",
					maxWidth: "900px",
					background: "#12161e",
					border: "2px solid #1e2432",
					borderRadius: "16px",
					overflow: "hidden",
					boxShadow: "0 20px 60px rgba(0, 0, 0, 0.5)",
				}}
			>
				{/* Header with glow */}
				<div
					style={{
						background: "linear-gradient(135deg, #0f1117 0%, #141820 100%)",
						borderBottom: "2px solid #1e2432",
						padding: "20px 32px",
						display: "flex",
						alignItems: "center",
						gap: "16px",
					}}
				>
					<div
						style={{
							width: "40px",
							height: "40px",
							borderRadius: "10px",
							background: "linear-gradient(135deg, #3b82f6 0%, #60a5fa 100%)",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							fontSize: "24px",
							fontWeight: "bold",
							color: "white",
							boxShadow: "0 4px 20px rgba(59, 130, 246, 0.4)",
						}}
					>
						α
					</div>
					<div style={{ fontSize: "20px", fontWeight: "700", color: "#f4f4f5" }}>
						AlphaSolver Dashboard
					</div>
				</div>
				
				{/* Tabs */}
				<div
					style={{
						display: "flex",
						gap: "8px",
						padding: "16px 24px",
						background: "#141820",
						borderBottom: "1px solid #1e2432",
					}}
				>
					{["Run", "Results", "Trading Plan"].map((tab, i) => {
						const tabOpacity = interpolate(frame, [10 + i * 10, 20 + i * 10], [0, 1], {
							extrapolateRight: "clamp",
							extrapolateLeft: "clamp",
						});
						return (
							<div
								key={tab}
								style={{
									opacity: tabOpacity,
									padding: "10px 20px",
									fontSize: "14px",
									fontWeight: i === 1 ? "700" : "500",
									color: i === 1 ? "#f4f4f5" : "#52525b",
									background: i === 1 ? "#12161e" : "transparent",
									borderRadius: "8px",
									border: i === 1 ? "1px solid #3b82f6" : "1px solid transparent",
								}}
							>
								{tab}
							</div>
						);
					})}
				</div>
				
				{/* Content with animated metrics */}
				<div style={{ padding: "40px", background: "#0f1117" }}>
					<div
						style={{
							display: "grid",
							gridTemplateColumns: "repeat(4, 1fr)",
							gap: "20px",
							marginBottom: "32px",
						}}
					>
						{[68.5, 3240, 1.5, 987].map((value, i) => {
							const cardOpacity = interpolate(frame, [20 + i * 8, 35 + i * 8], [0, 1], {
								extrapolateRight: "clamp",
								extrapolateLeft: "clamp",
							});
							const isHighlighted = highlightProgress > 0.5 && i === 0;
							return (
								<div
									key={i}
									style={{
										opacity: cardOpacity,
										background: isHighlighted
											? "linear-gradient(135deg, rgba(59, 130, 246, 0.2) 0%, rgba(59, 130, 246, 0.1) 100%)"
											: "linear-gradient(135deg, #12161e 0%, #1a1f2e 100%)",
										border: isHighlighted
											? "2px solid rgba(59, 130, 246, 0.5)"
											: "1px solid #1e2432",
										borderRadius: "12px",
										padding: "20px",
										boxShadow: isHighlighted
											? "0 8px 32px rgba(59, 130, 246, 0.3)"
											: "none",
										transform: isHighlighted ? "scale(1.05)" : "scale(1)",
										transition: "all 0.3s ease",
									}}
								>
									<div
										style={{
											fontSize: "11px",
											color: "#52525b",
											textTransform: "uppercase",
											letterSpacing: "0.05em",
											marginBottom: "12px",
										}}
									>
										{i === 0 ? "Pass Rate" : i === 1 ? "Expected Profit" : i === 2 ? "Attempts" : "ROI"}
									</div>
									<div
										style={{
											fontSize: "32px",
											fontWeight: "700",
											color: i === 1 || i === 3 ? "#22c55e" : i === 0 ? "#3b82f6" : "#f4f4f5",
											fontFamily: "'JetBrains Mono', monospace",
										}}
									>
										{i === 0 ? `${value}%` : i === 1 ? `$${value.toLocaleString()}` : i === 2 ? value.toFixed(1) : `${value}%`}
									</div>
								</div>
							);
						})}
					</div>
					
					{/* Chart preview with animation */}
					<div
						style={{
							background: "#12161e",
							border: "2px solid #1e2432",
							borderRadius: "12px",
							height: "320px",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
							position: "relative",
							overflow: "hidden",
							opacity: interpolate(frame, [60, 90], [0, 1], {
								extrapolateRight: "clamp",
								extrapolateLeft: "clamp",
							}),
						}}
					>
						<div
							style={{
								position: "absolute",
								inset: 0,
								background: "linear-gradient(135deg, rgba(34, 197, 94, 0.1) 0%, rgba(59, 130, 246, 0.1) 100%)",
							}}
						/>
						<div
							style={{
								fontSize: "16px",
								color: "#a1a1aa",
								fontWeight: "500",
								zIndex: 1,
							}}
						>
							📊 Live Equity Curves Visualization
						</div>
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
