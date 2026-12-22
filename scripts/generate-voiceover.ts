#!/usr/bin/env node
/**
 * Helper script to generate voiceover using ElevenLabs API
 * 
 * Usage:
 *   pnpm tsx scripts/generate-voiceover.ts
 * 
 * Requires ELEVENLABS_API_KEY in .env.local
 */

import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import { VOICEOVER_SCENES, ELEVENLABS_CONFIG } from "../app/remotion/data/voiceoverScript";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function generateVoiceover() {
	// Load environment variables
	const envPath = path.join(__dirname, "..", ".env.local");
	let apiKey: string | undefined;

	if (fs.existsSync(envPath)) {
		const envContent = fs.readFileSync(envPath, "utf-8");
		const match = envContent.match(/ELEVENLABS_API_KEY=(.+)/);
		if (match) {
			apiKey = match[1].trim();
		}
	}

	// Also check process.env (for runtime)
	apiKey = apiKey || process.env.ELEVENLABS_API_KEY;

	if (!apiKey) {
		console.error("❌ ELEVENLABS_API_KEY not found!");
		console.error("   Please add ELEVENLABS_API_KEY to your .env.local file");
		process.exit(1);
	}

	console.log("🎙️  Generating voiceover scenes with ElevenLabs...");
	console.log(`   Voice ID: ${ELEVENLABS_CONFIG.voiceId}`);
	console.log(`   Total scenes: ${VOICEOVER_SCENES.length}\n`);

	const publicDir = path.join(__dirname, "..", "public");
	
	// Ensure public directory exists
	if (!fs.existsSync(publicDir)) {
		fs.mkdirSync(publicDir, { recursive: true });
	}

	const generatedFiles: string[] = [];

	try {
		// Generate audio for each scene
		for (const scene of VOICEOVER_SCENES) {
			console.log(`📝 Generating Scene ${scene.scene}...`);
			console.log(`   Text: "${scene.text.substring(0, 50)}..."`);
			
			const response = await fetch(
				`https://api.elevenlabs.io/v1/text-to-speech/${ELEVENLABS_CONFIG.voiceId}`,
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
				console.error(`❌ ElevenLabs API error for Scene ${scene.scene}:`);
				console.error(errorText);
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

			const fileSizeKB = (buffer.length / 1024).toFixed(2);
			console.log(`   ✅ Scene ${scene.scene} saved: ${fileName} (${fileSizeKB} KB, ~${scene.duration}s)`);
			console.log("");
			
			generatedFiles.push(fileName);
		}

		console.log("✅ All voiceover scenes generated successfully!");
		console.log(`   Generated ${generatedFiles.length} files:`);
		generatedFiles.forEach(file => console.log(`   - ${file}`));
		console.log("");
	} catch (error) {
		console.error("❌ Error generating voiceover:");
		console.error(error);
		process.exit(1);
	}
}

generateVoiceover();
