"use client";

import React from "react";
import { Player } from "@remotion/player";
import { PromoVideo } from "@/app/remotion/PromoVideo";

/**
 * Preview page for Remotion video
 * Access at /remotion-preview during development
 */
export default function RemotionPreviewPage() {
	return (
		<div
			style={{
				minHeight: "100vh",
				background: "#0a0a0f",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: "40px",
			}}
		>
			<div
				style={{
					width: "100%",
					maxWidth: "1080px",
				}}
			>
				<h1
					style={{
						color: "#f4f4f5",
						fontSize: "24px",
						fontWeight: "600",
						marginBottom: "24px",
						textAlign: "center",
					}}
				>
					AlphaSolver Promotional Video Preview
				</h1>
				<div
					style={{
						background: "#12161e",
						border: "1px solid #1e2432",
						borderRadius: "12px",
						padding: "24px",
						overflow: "hidden",
					}}
				>
					<Player
						component={PromoVideo}
						durationInFrames={1350}
						compositionWidth={1080}
						compositionHeight={1080}
						fps={30}
						controls
						style={{
							width: "100%",
							aspectRatio: "1 / 1",
						}}
					/>
				</div>
				<div
					style={{
						marginTop: "24px",
						padding: "16px",
						background: "#12161e",
						border: "1px solid #1e2432",
						borderRadius: "8px",
						color: "#a1a1aa",
						fontSize: "14px",
						textAlign: "center",
					}}
				>
					<p>
						This is a preview of the promotional video. To render the final video file, use the
						render API endpoint or Remotion Lambda for production.
					</p>
				</div>
			</div>
		</div>
	);
}
