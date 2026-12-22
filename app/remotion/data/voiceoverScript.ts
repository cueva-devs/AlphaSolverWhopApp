/**
 * Voiceover script for AlphaSolver promotional video
 * 
 * Retention-optimized promotional walkthrough
 * Written as a promotional ad that walks through both scenes and app functionality
 * Script aligned precisely with scene timing for maximum retention
 * 
 * Total duration: ~45 seconds
 * Voice ID: dL6PiuAizR0BBfCmoB5I
 */

export const VOICEOVER_SCRIPT = `Presenting, AlphaSolver a tool designed specifically for prop firm traders.

Upload your trading strategies. AlphaSolver analyzes everything locally on your device, keeping your edge safe and secure.

Run up to 10,000 Monte Carlo simulations on your trading strategy, testing every possible scenario in seconds.

See your strategy's true odds. Find inconsistencies, spot improvements, and discover what's really working in your approach.

AlphaSolver will analyze all simulations and generate optimized trading strategies based on risk tolerance. AI creates personalized trading plans tailored to your strategy; helping you discover your true edge.

Try AlphaSolver free today on Whop. Know your odds before you risk your money.`;

/**
 * Scene-by-scene breakdown for timing reference
 * Promotional walkthrough format - guides viewers through app features
 */
export const VOICEOVER_SCENES = [
	{
		scene: 1,
		startTime: 1,
		duration: 4,
		text: "Presenting, AlphaSolver a tool designed specifically for prop firm traders.",
	},
	{
		scene: 2,
		startTime: 5,
		duration: 7,
		text: "Upload your trading strategies. AlphaSolver analyzes everything locally on your device, keeping your edge safe and secure.",
	},
	{
		scene: 3,
		startTime: 12,
		duration: 6,
		text: "Run up to 10,000 Monte Carlo simulations, testing every possible scenario in seconds.",
	},
	{
		scene: 4,
		startTime: 18,
		duration: 9,
		text: "See your strategy's true odds. Find inconsistencies, spot improvements, and discover what's really working in your approach.",
	},
	{
		scene: 5,
		startTime: 26,
		duration: 14,
		text: "AlphaSolver will analyze all simulations and generate optimized trading strategies based on risk tolerance. View your trading plans tailored to your strategy; helping you discover your true edge",
	},
	{
		scene: 6,
		startTime: 36,
		duration: 9,
		text: "Try AlphaSolver free today on Whop. Know your odds before you risk your money.",
	},
];

/**
 * ElevenLabs configuration
 */
export const ELEVENLABS_CONFIG = {
	voiceId: "dL6PiuAizR0BBfCmoB5I",
	modelId: "eleven_turbo_v2_5", // High-quality, low-latency model (replaces deprecated eleven_monolingual_v1)
	stability: 0.5,
	similarityBoost: 0.75,
	style: 0.0,
	useSpeakerBoost: true,
};
