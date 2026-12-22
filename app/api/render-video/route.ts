import { NextRequest, NextResponse } from "next/server";
import { bundle } from "@remotion/bundler";
import { renderMedia, selectComposition } from "@remotion/renderer";
import path from "path";
import fs from "fs";
import { VOICEOVER_SCENES, ELEVENLABS_CONFIG } from "@/app/remotion/data/voiceoverScript";

/**
 * Helper function to generate voiceover scene files if they don't exist
 */
async function ensureVoiceoverScenesExist(): Promise<void> {
	const publicDir = path.join(process.cwd(), "public");
	
	// Ensure public directory exists
	if (!fs.existsSync(publicDir)) {
		fs.mkdirSync(publicDir, { recursive: true });
	}

	// Check which scene files are missing
	const missingScenes = VOICEOVER_SCENES.filter(scene => {
		const fileName = `voiceover-scene-${scene.scene}.mp3`;
		const filePath = path.join(publicDir, fileName);
		return !fs.existsSync(filePath);
	});

	if (missingScenes.length === 0) {
		console.log("All voiceover scene files exist, skipping generation");
		return;
	}

	console.log(`Generating ${missingScenes.length} missing voiceover scene file(s)...`);

	const apiKey = process.env.ELEVENLABS_API_KEY;

	if (!apiKey) {
		throw new Error(
			"ELEVENLABS_API_KEY environment variable is not set. Cannot generate voiceover automatically."
		);
	}

	const voiceId = ELEVENLABS_CONFIG.voiceId;

	// Generate audio for each missing scene
	for (const scene of missingScenes) {
		console.log(`Generating Scene ${scene.scene}...`);

		const response = await fetch(
			`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}`,
			{
				method: "POST",
				headers: {
					"Accept": "audio/mpeg",
					"Content-Type": "application/json",
					"xi-api-key": apiKey,
				},
				body: JSON.stringify({
					text: scene.text,
					model_id: ELEVENLABS_CONFIG.modelId,
					voice_settings: {
						stability: ELEVENLABS_CONFIG.stability,
						similarity_boost: ELEVENLABS_CONFIG.similarityBoost,
						style: ELEVENLABS_CONFIG.style,
						use_speaker_boost: ELEVENLABS_CONFIG.useSpeakerBoost,
					},
				}),
			}
		);

		if (!response.ok) {
			const errorText = await response.text();
			console.error(`Failed to generate Scene ${scene.scene}: ${errorText}`);
			continue; // Skip this scene and continue with others
		}

		// Get audio buffer and save to file
		const audioBuffer = await response.arrayBuffer();
		const buffer = Buffer.from(audioBuffer);

		const fileName = `voiceover-scene-${scene.scene}.mp3`;
		const filePath = path.join(publicDir, fileName);

		// Write file
		fs.writeFileSync(filePath, buffer);
		console.log(`Scene ${scene.scene} generated: ${fileName} (${buffer.length} bytes)`);
	}
}

/**
 * API route for rendering Remotion videos
 * 
 * For Vercel deployment, use Remotion Lambda instead:
 * https://www.remotion.dev/docs/lambda
 * 
 * This implementation is for self-hosted deployments.
 */
export async function POST(request: NextRequest) {
	try {
		// Check if running on Vercel
		if (process.env.VERCEL) {
			return NextResponse.json(
				{
					error: "Video rendering on Vercel requires Remotion Lambda. Please use the Lambda API instead.",
					docs: "https://www.remotion.dev/docs/lambda",
				},
				{ status: 400 }
			);
		}

		const body = await request.json();
		const { compositionId = "PromoVideo", outputPath } = body;

		// Ensure voiceover scene files exist before rendering
		try {
			await ensureVoiceoverScenesExist();
		} catch (error) {
			console.error("Voiceover generation error:", error);
			return NextResponse.json(
				{
					error: "Failed to generate voiceover scenes",
					message: error instanceof Error ? error.message : "Unknown error",
					hint: "Make sure ELEVENLABS_API_KEY is set in your environment variables",
				},
				{ status: 500 }
			);
		}

		// Create output directory if it doesn't exist
		const outputDir = path.join(process.cwd(), ".remotion", "renders");
		if (!fs.existsSync(outputDir)) {
			fs.mkdirSync(outputDir, { recursive: true });
		}

		const finalOutputPath = outputPath || path.join(outputDir, `${compositionId}-${Date.now()}.mp4`);

		// Bundle Remotion
		const bundled = await bundle({
			entryPoint: path.join(process.cwd(), "app", "remotion", "Root.tsx"),
			webpackOverride: (config) => config,
		});

		// Select composition
		const composition = await selectComposition({
			serveUrl: bundled,
			id: compositionId,
			inputProps: {},
		});

		// Render video with high-quality settings for Twitter (1200x1200)
		await renderMedia({
			composition,
			serveUrl: bundled,
			codec: "h264",
			outputLocation: finalOutputPath,
			inputProps: {},
			// High-quality settings
			imageFormat: "jpeg",
			jpegQuality: 95,
			scale: 1, // Render at native resolution (1200x1200)
			// Video encoding settings - use preset for high quality
			videoBitrate: "high", // High quality preset
			audioBitrate: "320k",
		});

		return NextResponse.json({
			success: true,
			outputPath: finalOutputPath,
			message: "Video rendered successfully",
		});
	} catch (error) {
		console.error("Video rendering error:", error);
		return NextResponse.json(
			{
				error: "Failed to render video",
				message: error instanceof Error ? error.message : "Unknown error",
			},
			{ status: 500 }
		);
	}
}

/**
 * GET endpoint for checking render status or getting info
 */
export async function GET() {
	return NextResponse.json({
		message: "Remotion Video Render API",
		note: "For Vercel deployment, use Remotion Lambda instead",
		docs: "https://www.remotion.dev/docs/lambda",
	});
}
