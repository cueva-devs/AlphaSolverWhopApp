import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring } from "remotion";
import { tradingStrategies, winningClusters } from "../data/sampleData";
import { MeshGradient, AnimatedNoise } from "../components/Backgrounds";

export const TradingPlanScene: React.FC = () => {
	const frame = useCurrentFrame();
	
	// Scene fade in
	const sceneOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Current active tab based on frame
	const activeTabIndex = Math.min(
		Math.floor(interpolate(frame, [30, 180], [0, 5], {
			extrapolateRight: "clamp",
			extrapolateLeft: "clamp",
		})),
		4
	);
	
	// Clusters section entrance
	const clustersOpacity = interpolate(frame, [200, 230], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const clustersY = interpolate(frame, [200, 230], [30, 0], {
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
				gap: "32px",
				position: "relative",
			}}
		>
			{/* Consistent background - Scene 5 (smooth transition) */}
			<MeshGradient intensity={0.72} />
			<AnimatedNoise intensity={0.17} />
			{/* Title with improved typography */}
			<div
				style={{
					fontSize: "48px",
					fontWeight: "700",
					color: "#f4f4f5",
					textAlign: "center",
					fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
					zIndex: 10,
					letterSpacing: "-0.02em",
				}}
			>
				Optimized Trading Plans
			</div>
			
			{/* Strategy Tabs */}
			<div
				style={{
					display: "flex",
					gap: "12px",
					marginBottom: "16px",
					zIndex: 10,
					flexWrap: "wrap",
					justifyContent: "center",
				}}
			>
				{tradingStrategies.map((strategy, i) => {
					const delay = 30 + i * 15;
					const tabOpacity = interpolate(frame, [delay, delay + 20], [0, 1], {
						extrapolateRight: "clamp",
						extrapolateLeft: "clamp",
					});
					const tabScale = spring({
						frame: Math.max(0, frame - delay),
						fps: 30,
						config: { damping: 15, stiffness: 200 },
						from: 0.9,
						to: 1,
					});
					
					const isActive = i === activeTabIndex;
					
					return (
						<div
							key={strategy.id}
							style={{
								opacity: tabOpacity,
								transform: `scale(${isActive ? 1.05 : tabScale})`,
								padding: "16px 24px",
								background: isActive
									? `linear-gradient(135deg, ${strategy.color}20 0%, ${strategy.color}08 100%)`
									: "linear-gradient(135deg, rgba(18, 22, 30, 0.9) 0%, rgba(26, 31, 46, 0.9) 100%)",
								backdropFilter: "blur(10px)",
								border: `2px solid ${isActive ? strategy.color : "rgba(30, 36, 50, 0.8)"}`,
								borderRadius: "12px",
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								gap: "8px",
								minWidth: "140px",
								boxShadow: isActive
									? `0 0 30px ${strategy.color}30, 0 4px 20px rgba(0, 0, 0, 0.3)`
									: "0 2px 10px rgba(0, 0, 0, 0.2)",
								transition: "all 0.2s ease-out",
							}}
						>
							{/* Color indicator bar instead of emoji */}
							<div
								style={{
									width: "32px",
									height: "4px",
									borderRadius: "2px",
									background: strategy.color,
									opacity: isActive ? 1 : 0.5,
								}}
							/>
							<span
								style={{
									fontSize: "14px",
									fontWeight: "600",
									color: isActive ? strategy.color : "#a1a1aa",
									textAlign: "center",
									fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
								}}
							>
								{strategy.label}
							</span>
						</div>
					);
				})}
			</div>
			
			{/* Active Strategy Details */}
			<div
				style={{
					width: "100%",
					maxWidth: "900px",
					zIndex: 10,
					opacity: interpolate(frame, [60, 90], [0, 1], {
						extrapolateRight: "clamp",
						extrapolateLeft: "clamp",
					}),
				}}
			>
				<StrategyDetails 
					strategy={tradingStrategies[activeTabIndex]} 
					frame={frame}
				/>
			</div>
			
			{/* Winning Clusters Section */}
			<div
				style={{
					opacity: clustersOpacity,
					transform: `translateY(${clustersY}px)`,
					width: "100%",
					maxWidth: "900px",
					zIndex: 10,
				}}
			>
				<div
					style={{
						fontSize: "20px",
						fontWeight: "600",
						color: "#f4f4f5",
						marginBottom: "16px",
						display: "flex",
						alignItems: "center",
						gap: "12px",
						fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
					}}
				>
					<div
						style={{
							width: "4px",
							height: "20px",
							borderRadius: "2px",
							background: "linear-gradient(180deg, #22c55e 0%, #16a34a 100%)",
						}}
					/>
					Winning Scenario Clusters
				</div>
				
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(4, 1fr)",
						gap: "12px",
					}}
				>
					{winningClusters.map((cluster, i) => {
						const clusterDelay = 220 + i * 20;
						const clusterOpacity = interpolate(frame, [clusterDelay, clusterDelay + 20], [0, 1], {
							extrapolateRight: "clamp",
							extrapolateLeft: "clamp",
						});
						
						return (
							<div
								key={cluster.name}
								style={{
									opacity: clusterOpacity,
									background: "linear-gradient(135deg, rgba(18, 22, 30, 0.9) 0%, rgba(26, 31, 46, 0.9) 100%)",
									backdropFilter: "blur(10px)",
									border: "1px solid rgba(30, 36, 50, 0.8)",
									borderRadius: "12px",
									padding: "16px",
									boxShadow: "0 4px 20px rgba(0, 0, 0, 0.3)",
								}}
							>
								<div
									style={{
										fontSize: "14px",
										fontWeight: "600",
										color: "#f4f4f5",
										marginBottom: "8px",
										fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
									}}
								>
									{cluster.name}
								</div>
								<div
									style={{
										fontSize: "24px",
										fontWeight: "700",
										color: "#22c55e",
										marginBottom: "4px",
										fontFamily: "'JetBrains Mono', monospace",
									}}
								>
									{cluster.probability}%
								</div>
								<div
									style={{
										fontSize: "12px",
										color: "#71717a",
										fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
									}}
								>
									{cluster.days} days  •  ${cluster.payout.toLocaleString()}
								</div>
							</div>
						);
					})}
				</div>
			</div>
		</AbsoluteFill>
	);
};

/**
 * Strategy details card
 */
const StrategyDetails: React.FC<{ 
	strategy: typeof tradingStrategies[0]; 
	frame: number;
}> = ({ strategy, frame }) => {
	const metrics = strategy.metrics;
	
	// Animate details appearance
	const detailsOpacity = interpolate(frame, [0, 20], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	return (
		<div
			style={{
				opacity: detailsOpacity,
				background: "linear-gradient(135deg, rgba(18, 22, 30, 0.95) 0%, rgba(26, 31, 46, 0.95) 100%)",
				backdropFilter: "blur(10px)",
				border: `2px solid ${strategy.color}40`,
				borderRadius: "20px",
				padding: "28px",
				width: "100%",
				display: "flex",
				flexDirection: "column",
				gap: "20px",
				boxShadow: `0 8px 40px rgba(0, 0, 0, 0.4), 0 0 30px ${strategy.color}20`,
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: "16px",
				}}
			>
				{/* Color accent bar instead of emoji */}
				<div
					style={{
						width: "6px",
						height: "48px",
						borderRadius: "3px",
						background: strategy.color,
					}}
				/>
				<div>
					<div
						style={{
							fontSize: "24px",
							fontWeight: "700",
							color: strategy.color,
							fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
						}}
					>
						{strategy.label}
					</div>
					<div
						style={{
							fontSize: "14px",
							color: "#71717a",
							marginTop: "2px",
							fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
						}}
					>
						{strategy.description}
					</div>
				</div>
			</div>
			
			<div
				style={{
					display: "grid",
					gridTemplateColumns: "repeat(4, 1fr)",
					gap: "20px",
				}}
			>
				<MetricBox label="Days to Pass" value={metrics.daysToPass.toString()} delay={10} frame={frame} />
				<MetricBox label="Daily Profit" value={metrics.dailyProfit} highlight delay={20} frame={frame} />
				<MetricBox label="Win Rate" value={metrics.winRate} delay={30} frame={frame} />
				<MetricBox label="Max Drawdown" value={metrics.maxDrawdown} subdued delay={40} frame={frame} />
			</div>
		</div>
	);
};

/**
 * Individual metric box
 */
const MetricBox: React.FC<{ 
	label: string; 
	value: string;
	highlight?: boolean;
	subdued?: boolean;
	delay?: number;
	frame: number;
}> = ({ label, value, highlight, subdued, delay = 0, frame }) => {
	const boxOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const boxScale = spring({
		frame: Math.max(0, frame - delay),
		fps: 30,
		config: { damping: 12, stiffness: 200 },
		from: 0.9,
		to: 1,
	});
	
	return (
		<div
			style={{
				opacity: boxOpacity,
				transform: `scale(${boxScale})`,
				background: highlight 
					? "rgba(34, 197, 94, 0.1)" 
					: "rgba(0, 0, 0, 0.3)",
				borderRadius: "10px",
				padding: "14px",
				textAlign: "center",
				border: highlight ? "1px solid rgba(34, 197, 94, 0.3)" : "1px solid rgba(255, 255, 255, 0.05)",
			}}
		>
			<div
				style={{
					fontSize: "11px",
					color: "#52525b",
					marginBottom: "6px",
					textTransform: "uppercase",
					letterSpacing: "0.08em",
					fontWeight: "500",
					fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
				}}
			>
				{label}
			</div>
			<div
				style={{
					fontSize: "20px",
					fontWeight: "700",
					color: highlight ? "#22c55e" : subdued ? "#71717a" : "#f4f4f5",
					fontFamily: "'JetBrains Mono', monospace",
				}}
			>
				{value}
			</div>
		</div>
	);
};
