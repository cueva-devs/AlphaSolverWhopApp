import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import { VOICEOVER_SCENES, ELEVENLABS_CONFIG } from "@/app/remotion/data/voiceoverScript";

/**
 * API route to generate voiceover using ElevenLabs
 * 
 * POST /api/generate-voiceover
 * 
 * Generates audio file and saves it to public/voiceover.mp3
 */
export async function POST(request: NextRequest) {
	try {
		const apiKey = process.env.ELEVENLABS_API_KEY;
		
		if (!apiKey) {
			return NextResponse.json(
				{
					error: "ELEVENLABS_API_KEY environment variable is not set",
					hint: "Add ELEVENLABS_API_KEY to your .env.local file",
				},
				{ status: 500 }
			);
		}

		const body = await request.json().catch(() => ({}));
		const { scene: requestedScene } = body;

		const publicDir = path.join(process.cwd(), "public");
		
		// Ensure public directory exists
		if (!fs.existsSync(publicDir)) {
			fs.mkdirSync(publicDir, { recursive: true });
		}

		const voiceId = ELEVENLABS_CONFIG.voiceId;
		const generatedFiles: Array<{ scene: number; path: string; fileSize: number }> = [];

		// Determine which scenes to generate
		const scenesToGenerate = requestedScene
			? VOICEOVER_SCENES.filter(s => s.scene === requestedScene)
			: VOICEOVER_SCENES;

		// Generate audio for each scene
		for (const scene of scenesToGenerate) {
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
				console.error(`ElevenLabs API error for Scene ${scene.scene}:`, errorText);
				continue; // Skip this scene and continue with others
			}

			// Get audio buffer
			const audioBuffer = await response.arrayBuffer();
			const buffer = Buffer.from(audioBuffer);

			// Save to public directory
			const fileName = `voiceover-scene-${scene.scene}.mp3`;
			const outputPath = path.join(publicDir, fileName);

			// Write file
			fs.writeFileSync(outputPath, buffer);

			generatedFiles.push({
				scene: scene.scene,
				path: `/${fileName}`,
				fileSize: buffer.length,
			});
		}

		return NextResponse.json({
			success: true,
			message: `Generated ${generatedFiles.length} voiceover scene(s)`,
			files: generatedFiles,
		});
	} catch (error) {
		console.error("Voiceover generation error:", error);
		return NextResponse.json(
			{
				error: "Failed to generate voiceover",
				message: error instanceof Error ? error.message : "Unknown error",
			},
			{ status: 500 }
		);
	}
}

/**
 * GET endpoint for checking status
 */
export async function GET() {
	const publicDir = path.join(process.cwd(), "public");
	const sceneFiles = VOICEOVER_SCENES.map(scene => {
		const fileName = `voiceover-scene-${scene.scene}.mp3`;
		const filePath = path.join(publicDir, fileName);
		const exists = fs.existsSync(filePath);
		return {
			scene: scene.scene,
			fileName,
			exists,
			path: exists ? `/${fileName}` : null,
		};
	});

	return NextResponse.json({
		message: "ElevenLabs Voiceover Generation API",
		scenes: sceneFiles,
		config: {
			voiceId: ELEVENLABS_CONFIG.voiceId,
			hasApiKey: !!process.env.ELEVENLABS_API_KEY,
		},
	});
}
