import fs from "fs";
import path from "path";
import type { SavedRun, SimulationResult } from "../../experiences/[experienceId]/types";

/**
 * Check if CompressionStream API is available (Node.js 18+)
 */
function isCompressionSupported(): boolean {
	try {
		// In Node.js, we use zlib instead of CompressionStream
		return true;
	} catch {
		return false;
	}
}

/**
 * Decompress gzip data using Node.js zlib
 */
async function decompressData(data: Uint8Array): Promise<string> {
	const { gunzipSync } = await import("zlib");
	
	// Check if data is gzip compressed by looking at magic bytes
	const GZIP_MAGIC = [0x1f, 0x8b];
	const isCompressed = data.length >= 2 && data[0] === GZIP_MAGIC[0] && data[1] === GZIP_MAGIC[1];
	
	if (!isCompressed) {
		// Data is not compressed, return as string
		return new TextDecoder().decode(data);
	}
	
	// Decompress using zlib
	const decompressed = gunzipSync(Buffer.from(data));
	return decompressed.toString("utf-8");
}

/**
 * Load and parse an .alphasolver file
 * This function reads the file from the public directory and extracts simulation data
 */
export async function loadSimulationData(filePath: string): Promise<SimulationResult> {
	try {
		// Read file from public directory
		const fullPath = path.join(process.cwd(), "public", filePath);
		
		if (!fs.existsSync(fullPath)) {
			throw new Error(`File not found: ${fullPath}`);
		}
		
		// Read file as buffer
		const fileBuffer = fs.readFileSync(fullPath);
		const uint8Array = new Uint8Array(fileBuffer);
		
		// Decompress if needed
		const decompressed = await decompressData(uint8Array);
		
		// Parse JSON
		const savedRun = JSON.parse(decompressed) as SavedRun;
		
		// Validate structure
		if (!savedRun.version || !savedRun.result || !savedRun.accountConfig) {
			throw new Error("Invalid file format: missing required fields");
		}
		
		return savedRun.result;
	} catch (error) {
		throw new Error(
			`Failed to load simulation data: ${error instanceof Error ? error.message : String(error)}`
		);
	}
}

/**
 * Load simulation data from the default Topstep file
 */
export async function loadDefaultSimulationData(): Promise<SimulationResult> {
	return loadSimulationData("Topstep_50k_2026-01-24.alphasolver");
}
