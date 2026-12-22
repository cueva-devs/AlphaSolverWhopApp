import React from "react";
import { AbsoluteFill } from "remotion";

interface GlassmorphismProps {
	children: React.ReactNode;
	blur?: number;
	opacity?: number;
}

/**
 * Glassmorphism backdrop blur effect
 * Creates modern, sophisticated UI panels
 */
export const Glassmorphism: React.FC<GlassmorphismProps> = ({
	children,
	blur = 20,
	opacity = 0.1,
}) => {
	return (
		<div
			style={{
				position: "relative",
				background: `rgba(255, 255, 255, ${opacity})`,
				backdropFilter: `blur(${blur}px)`,
				WebkitBackdropFilter: `blur(${blur}px)`,
				borderRadius: "16px",
				border: "1px solid rgba(255, 255, 255, 0.1)",
				boxShadow: "0 8px 32px rgba(0, 0, 0, 0.3)",
			}}
		>
			{children}
		</div>
	);
};
