import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, spring } from "remotion";
import { propFirms, tradingPlatforms } from "../data/sampleData";
import { MeshGradient, AnimatedNoise } from "../components/Backgrounds";

export const UploadScene: React.FC = () => {
	const frame = useCurrentFrame();
	
	// Scene fade in
	const sceneOpacity = interpolate(frame, [0, 15], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Title animation
	const titleY = interpolate(frame, [0, 20], [-30, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// CSV file animation - drops down
	const csvY = spring({
		frame: Math.max(0, frame - 30),
		fps: 30,
		config: { damping: 12, stiffness: 100 },
		from: -100,
		to: 0,
	});
	
	const csvOpacity = interpolate(frame, [30, 45], [0, 1], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	const csvRotate = interpolate(frame, [30, 60], [-10, 0], {
		extrapolateRight: "clamp",
		extrapolateLeft: "clamp",
	});
	
	// Upload box glow pulse
	const glowPulse = interpolate(
		Math.sin(frame * 0.15),
		[-1, 1],
		[0.2, 0.5]
	);
	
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
			}}
		>
			{/* Consistent background - Scene 2 (smooth transition from Scene 1) */}
			<MeshGradient intensity={0.73} />
			<AnimatedNoise intensity={0.17} />
			{/* Title with improved typography */}
			<div
				style={{
					transform: `translateY(${titleY}px)`,
					opacity: interpolate(frame, [0, 20], [0, 1], {
						extrapolateRight: "clamp",
						extrapolateLeft: "clamp",
					}),
					fontSize: "52px",
					fontWeight: "700",
					color: "#f4f4f5",
					textAlign: "center",
					marginBottom: "60px",
					fontFamily: "'Space Grotesk', -apple-system, BlinkMacSystemFont, sans-serif",
					zIndex: 10,
					letterSpacing: "-0.02em",
				}}
			>
				Upload Your Trade Log
			</div>
			
			{/* Main content area - improved layout to showcase features */}
			<div
				style={{
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					gap: "120px",
					width: "100%",
					maxWidth: "1150px",
					zIndex: 10,
				}}
			>
				{/* Upload zone with CSV file - enhanced visual */}
				<div
					style={{
						position: "relative",
						width: "360px",
						height: "320px",
						background: "linear-gradient(135deg, rgba(18, 22, 30, 0.95) 0%, rgba(26, 31, 46, 0.95) 100%)",
						backdropFilter: "blur(10px)",
						border: `2px dashed rgba(0, 212, 255, ${0.4 + glowPulse * 0.2})`,
						borderRadius: "24px",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: "center",
						boxShadow: `0 8px 50px rgba(0, 212, 255, ${glowPulse * 0.4}), 0 0 60px rgba(0, 212, 255, ${glowPulse * 0.2})`,
						transition: "all 0.3s ease",
					}}
				>
					{/* CSV File icon dropping - enhanced */}
					<div
						style={{
							transform: `translateY(${csvY}px) rotate(${csvRotate}deg)`,
							opacity: csvOpacity,
							marginBottom: "24px",
						}}
					>
						<div
							style={{
								width: "100px",
								height: "120px",
								background: "linear-gradient(135deg, #22c55e 0%, #16a34a 100%)",
								borderRadius: "12px",
								display: "flex",
								flexDirection: "column",
								alignItems: "center",
								justifyContent: "center",
								boxShadow: "0 12px 40px rgba(34, 197, 94, 0.5), 0 0 30px rgba(34, 197, 94, 0.3)",
								position: "relative",
							}}
						>
							{/* File fold - enhanced */}
							<div
								style={{
									position: "absolute",
									top: 0,
									right: 0,
									width: "24px",
									height: "24px",
									background: "#16a34a",
									borderBottomLeftRadius: "12px",
									boxShadow: "-2px 2px 8px rgba(0, 0, 0, 0.2)",
								}}
							/>
							<span style={{ fontSize: "28px", fontWeight: "700", color: "white", letterSpacing: "0.05em" }}>CSV</span>
						</div>
					</div>
					
					<div
						style={{
							fontSize: "18px",
							color: "#a1a1aa",
							textAlign: "center",
							fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
							fontWeight: "500",
						}}
					>
						Drop your trade log here
					</div>
				</div>
				
				{/* Supported platforms and firms - enhanced layout */}
				<div
					style={{
						display: "flex",
						flexDirection: "column",
						gap: "48px",
						background: "linear-gradient(135deg, rgba(18, 22, 30, 0.6) 0%, rgba(26, 31, 46, 0.6) 100%)",
						backdropFilter: "blur(10px)",
						padding: "32px",
						borderRadius: "20px",
						border: "1px solid rgba(255, 255, 255, 0.05)",
					}}
				>
					{/* Prop Firms - enhanced */}
					<div>
						<div
							style={{
								fontSize: "14px",
								fontWeight: "600",
								color: "#71717a",
								textTransform: "uppercase",
								letterSpacing: "0.14em",
								marginBottom: "24px",
								fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
							}}
						>
							Supported Prop Firms
						</div>
						<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
							{propFirms.map((firm, i) => {
								const delay = 50 + i * 20;
								const textOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
									extrapolateRight: "clamp",
									extrapolateLeft: "clamp",
								});
								const textX = interpolate(frame, [delay, delay + 20], [-20, 0], {
									extrapolateRight: "clamp",
									extrapolateLeft: "clamp",
								});
								
								return (
									<div
										key={firm.name}
										style={{
											opacity: textOpacity,
											transform: `translateX(${textX}px)`,
											display: "flex",
											alignItems: "center",
											gap: "14px",
										}}
									>
										<div
											style={{
												width: "10px",
												height: "10px",
												borderRadius: "50%",
												background: firm.color,
												boxShadow: `0 0 16px ${firm.color}80`,
											}}
										/>
										<span
											style={{
												fontSize: "20px",
												fontWeight: "500",
												color: "#e4e4e7",
												fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
											}}
										>
											{firm.name}
										</span>
									</div>
								);
							})}
						</div>
					</div>
					
					{/* Trading Platforms - enhanced */}
					<div>
						<div
							style={{
								fontSize: "14px",
								fontWeight: "600",
								color: "#71717a",
								textTransform: "uppercase",
								letterSpacing: "0.14em",
								marginBottom: "24px",
								fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
							}}
						>
							CSV Formats
						</div>
						<div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
							{tradingPlatforms.map((platform, i) => {
								const delay = 110 + i * 20;
								const textOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
									extrapolateRight: "clamp",
									extrapolateLeft: "clamp",
								});
								const textX = interpolate(frame, [delay, delay + 20], [-20, 0], {
									extrapolateRight: "clamp",
									extrapolateLeft: "clamp",
								});
								
								return (
									<div
										key={platform.name}
										style={{
											opacity: textOpacity,
											transform: `translateX(${textX}px)`,
											display: "flex",
											alignItems: "center",
											gap: "14px",
										}}
									>
										<div
											style={{
												width: "8px",
												height: "8px",
												borderRadius: "50%",
												background: "#00d4ff",
												boxShadow: "0 0 12px rgba(0, 212, 255, 0.6)",
											}}
										/>
										<span
											style={{
												fontSize: "18px",
												fontWeight: "400",
												color: "#a1a1aa",
												fontFamily: "'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif",
											}}
										>
											{platform.name}
										</span>
									</div>
								);
							})}
						</div>
					</div>
				</div>
			</div>
		</AbsoluteFill>
	);
};
