import type { SimulationResult } from "../../experiences/[experienceId]/types";

/**
 * Supported Prop Firms
 */
export const propFirms = [
	{ name: "Topstep", color: "#00d4ff" },
	{ name: "Take Profit Trader", color: "#22c55e" },
	{ name: "Funded Futures Network", color: "#f59e0b" },
	{ name: "Tradeify", color: "#a855f7" },
];

/**
 * Supported Trading Platforms (CSV formats)
 */
export const tradingPlatforms = [
	{ name: "NinjaTrader" },
	{ name: "TradingView" },
	{ name: "Rithmic" },
	{ name: "Tradovate" },
];

/**
 * Trading Plan Strategies
 */
export const tradingStrategies = [
	{
		id: "risk_adjusted",
		label: "Risk Adjusted",
		description: "Balanced risk and reward",
		color: "#3b82f6",
		metrics: {
			daysToPass: 12,
			dailyProfit: "$285",
			winRate: "62%",
			maxDrawdown: "$1,247",
		},
	},
	{
		id: "fastest",
		label: "Fastest Pass",
		description: "Aggressive, quick results",
		color: "#f59e0b",
		metrics: {
			daysToPass: 8,
			dailyProfit: "$420",
			winRate: "58%",
			maxDrawdown: "$1,580",
		},
	},
	{
		id: "safest",
		label: "Safest Path",
		description: "Conservative approach",
		color: "#22c55e",
		metrics: {
			daysToPass: 18,
			dailyProfit: "$175",
			winRate: "68%",
			maxDrawdown: "$890",
		},
	},
	{
		id: "highest_probability",
		label: "Highest Probability",
		description: "Best odds of passing",
		color: "#8b5cf6",
		metrics: {
			daysToPass: 14,
			dailyProfit: "$230",
			winRate: "71%",
			maxDrawdown: "$1,120",
		},
	},
	{
		id: "highest_payout",
		label: "Highest Payout",
		description: "Maximum profit potential",
		color: "#ec4899",
		metrics: {
			daysToPass: 10,
			dailyProfit: "$380",
			winRate: "55%",
			maxDrawdown: "$1,650",
		},
	},
];

/**
 * Winning Scenario Clusters
 */
export const winningClusters = [
	{
		name: "Fast Aggressive",
		probability: 32.4,
		days: 8,
		maxDrawdown: 487,
		payout: 3240,
	},
	{
		name: "Steady Conservative",
		probability: 24.8,
		days: 14,
		maxDrawdown: 1124,
		payout: 3067,
	},
	{
		name: "Slow & Safe",
		probability: 19.7,
		days: 20,
		maxDrawdown: 1687,
		payout: 3012,
	},
	{
		name: "Breakout Trader",
		probability: 11.6,
		days: 11,
		maxDrawdown: 890,
		payout: 2850,
	},
];

/**
 * Sample simulation data for promotional video
 * Realistic data matching SimulationResult type structure
 */
export const sampleSimulationResult: SimulationResult = {
	expectedPayout: 3240,
	passProbability: 68.5,
	failProbability: 31.5,
	maxDrawdown: 1247,
	equityCurves: generateEquityCurves(),
	finalValues: generateFinalValues(),
	winningPathIndices: Array.from({ length: 6850 }, (_, i) => i),
	losingPathIndices: Array.from({ length: 3150 }, (_, i) => i + 6850),
	averageFinalValue: 53240,
	medianFinalValue: 53000,
	winRate: 0.62,
	totalTrades: 1240,
	netPnlPerAttempt: 3240,
	expectedAttemptsToPass: 1.46,
	avgDaysToPass: 12.3,
	avgDaysInFunded: 8.7,
	totalDaysToPayout: 21,
	initialPurchase: 149,
	monthlyRebill: 149,
	fundedSetup: 149,
	avgTotalCostsIfPass: 298,
	avgGrossPayoutIfPass: 3240,
	avgNetProfitIfPass: 2942,
	avgDaysBeforeFail: 6.2,
	avgCostLostIfFail: 149,
	failInEvalPercent: 24.3,
	failInFundedPercent: 7.2,
	expectedCostToPayout: 298,
	expectedGrossPayout: 3240,
	expectedROI: 987,
	passRateCiLower: 67.5,
	passRateCiUpper: 69.5,
	confidenceLevel: 0.95,
	timeoutRate: 0,
	tradesPerDayDistribution: [0.02, 0.08, 0.19, 0.28, 0.22, 0.13, 0.08],
	tradePnlDistribution: [-2000, -1500, -1000, -500, 0, 500, 1000, 1500, 2000, 3000],
	avgTradesPerDay: 3.8,
	avgTradePnl: 145,
	mostProbableOutcomes: [
		{
			scenario: "Fast Pass - Aggressive Strategy",
			probability: 32.4,
			days: 8,
			maxDD: 487,
			netPnl: 3240,
		},
		{
			scenario: "Steady Pass - Conservative Strategy",
			probability: 24.8,
			days: 14,
			maxDD: 1124,
			netPnl: 3067,
		},
		{
			scenario: "Slow Pass - Balanced Strategy",
			probability: 19.7,
			days: 20,
			maxDD: 1687,
			netPnl: 3012,
		},
		{
			scenario: "Early Bust - High Risk",
			probability: 12.3,
			days: 6,
			maxDD: 2000,
			netPnl: -450,
		},
		{
			scenario: "Late Bust - Low Frequency",
			probability: 10.8,
			days: 15,
			maxDD: 2000,
			netPnl: -450,
		},
	],
};

/**
 * Generate sample equity curves for video visualization
 * Returns array of equity paths (each path is array of daily balances)
 */
function generateEquityCurves(): number[][] {
	const curves: number[][] = [];
	const initialBalance = 50000;
	const numPaths = 50; // Limit for video performance
	
	// Generate winning paths (green)
	for (let i = 0; i < 30; i++) {
		const path: number[] = [initialBalance];
		let equity = initialBalance;
		
		for (let day = 1; day <= 20; day++) {
			// Winning path - generally upward trend
			const dailyChange = 150 + Math.sin(day * 0.5) * 80 + (Math.random() - 0.3) * 100;
			equity = Math.max(initialBalance - 2000, Math.min(initialBalance + 3500, equity + dailyChange));
			path.push(equity);
		}
		curves.push(path);
	}
	
	// Generate losing paths (red)
	for (let i = 0; i < 20; i++) {
		const path: number[] = [initialBalance];
		let equity = initialBalance;
		
		for (let day = 1; day <= 20; day++) {
			// Losing path - hits max loss
			const dailyChange = -120 + Math.sin(day * 0.7) * 60 + (Math.random() - 0.5) * 150;
			equity = Math.max(initialBalance - 2000, Math.min(initialBalance + 1000, equity + dailyChange));
			path.push(equity);
		}
		curves.push(path);
	}
	
	return curves;
}

/**
 * Generate final values array matching equity curves
 */
function generateFinalValues(): number[] {
	const curves = generateEquityCurves();
	return curves.map(curve => curve[curve.length - 1] - 50000); // PnL
}

/**
 * Sample equity paths data for chart animation
 * Simplified version for smoother video rendering
 */
export const sampleEquityPaths = [
	// Fast pass path
	{
		label: "Fast Pass",
		color: "#22c55e",
		path: [50000, 50150, 50320, 50580, 50890, 51200, 51550, 51900, 52200, 52500, 52800, 53000, 53200, 53300, 53350, 53380, 53400, 53420, 53450, 53500, 53500],
	},
	// Steady pass path
	{
		label: "Steady Pass",
		color: "#22c55e",
		path: [50000, 50080, 50160, 50280, 50420, 50580, 50750, 50920, 51100, 51300, 51500, 51700, 51900, 52100, 52300, 52500, 52700, 52850, 52950, 53000, 53000],
	},
	// Slow pass path
	{
		label: "Slow Pass",
		color: "#22c55e",
		path: [50000, 50050, 50100, 50180, 50280, 50400, 50530, 50680, 50850, 51030, 51220, 51420, 51630, 51850, 52080, 52320, 52560, 52780, 52920, 53000, 53000],
	},
	// Early bust path
	{
		label: "Early Bust",
		color: "#ef4444",
		path: [50000, 50120, 50200, 50150, 50000, 49800, 49500, 49200, 48900, 48600, 48300, 48000, 48000, 48000, 48000, 48000, 48000, 48000, 48000, 48000, 48000],
	},
	// Late bust path
	{
		label: "Late Bust",
		color: "#ef4444",
		path: [50000, 50080, 50160, 50240, 50320, 50400, 50480, 50560, 50640, 50720, 50800, 50850, 50800, 50700, 50500, 50200, 49900, 49600, 49300, 49000, 48000],
	},
];

/**
 * Key metrics for display
 */
export const keyMetrics = [
	{ label: "Pass Rate", value: 68.5, suffix: "%", positive: true },
	{ label: "Expected Profit", value: 3240, prefix: "$", positive: true },
	{ label: "ROI", value: 987, suffix: "%", positive: true },
	{ label: "Avg Attempts", value: 1.5, decimals: 1 },
];
