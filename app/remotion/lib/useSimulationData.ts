import { useMemo } from "react";
import type { SimulationResult } from "../../experiences/[experienceId]/types";
import { sampleSimulationResult } from "../data/sampleData";

/**
 * Hook to provide simulation data to Remotion components
 * In production, this would load from the .alphasolver file
 * For now, it provides sample data but can be extended to load real data
 */
export function useSimulationData(): SimulationResult {
	// In Remotion, we can't use async hooks easily, so we'll load data synchronously
	// For render time, the data should be loaded at build/bundle time
	// For now, return sample data - in production, this would be replaced with
	// data loaded from the .alphasolver file at build time
	
	return useMemo(() => {
		return sampleSimulationResult;
	}, []);
}

/**
 * Process equity curves to create visualization-friendly paths
 * Groups paths by outcome (winning/losing) and creates representative paths
 */
export function processEquityCurves(
	equityCurves: number[][],
	winningPathIndices?: number[],
	losingPathIndices?: number[],
	initialBalance: number = 50000
): {
	fastPass: number[];
	steadyPass: number[];
	slowPass: number[];
	earlyBust: number[];
	lateBust: number[];
	median: number[];
} {
	if (!equityCurves || equityCurves.length === 0) {
		// Return default paths if no data
		return {
			fastPass: Array.from({ length: 21 }, () => 0),
			steadyPass: Array.from({ length: 21 }, () => 0),
			slowPass: Array.from({ length: 21 }, () => 0),
			earlyBust: Array.from({ length: 21 }, () => -2000),
			lateBust: Array.from({ length: 21 }, () => -2000),
			median: Array.from({ length: 21 }, () => 0),
		};
	}
	
	const winningSet = new Set(winningPathIndices || []);
	const losingSet = new Set(losingPathIndices || []);
	
	// Separate winning and losing paths
	const winningCurves: number[][] = [];
	const losingCurves: number[][] = [];
	
	equityCurves.forEach((curve, index) => {
		if (winningSet.has(index)) {
			winningCurves.push(curve);
		} else if (losingSet.has(index)) {
			losingCurves.push(curve);
		}
	});
	
	// Calculate final PnL for each path
	const winningPnLs = winningCurves.map(curve => {
		const finalValue = curve[curve.length - 1];
		return finalValue - initialBalance;
	});
	
	const losingPnLs = losingCurves.map(curve => {
		const finalValue = curve[curve.length - 1];
		return finalValue - initialBalance;
	});
	
	// Find representative paths
	// Fast pass: highest final PnL among winners
	const fastPassIndex = winningPnLs.indexOf(Math.max(...winningPnLs));
	const fastPass = winningCurves[fastPassIndex] || [];
	
	// Steady pass: median final PnL among winners
	const sortedWinningPnLs = [...winningPnLs].sort((a, b) => a - b);
	const medianWinningPnL = sortedWinningPnLs[Math.floor(sortedWinningPnLs.length / 2)];
	const steadyPassIndex = winningPnLs.indexOf(medianWinningPnL);
	const steadyPass = winningCurves[steadyPassIndex] || [];
	
	// Slow pass: lowest final PnL among winners (but still passing)
	const slowPassIndex = winningPnLs.indexOf(Math.min(...winningPnLs));
	const slowPass = winningCurves[slowPassIndex] || [];
	
	// Early bust: fastest failure
	const earlyBustIndex = losingCurves.findIndex(curve => {
		// Find curve that hits max loss earliest
		const maxLoss = initialBalance - 2000;
		return curve.some(value => value <= maxLoss);
	});
	const earlyBust = losingCurves[earlyBustIndex] || [];
	
	// Late bust: fails late in the challenge
	const lateBustIndex = losingCurves.findIndex((curve, idx) => {
		if (idx === earlyBustIndex) return false;
		// Prefer curves that fail later
		const daysToFailure = curve.findIndex(value => value <= initialBalance - 2000);
		return daysToFailure > 10;
	});
	const lateBust = losingCurves[lateBustIndex] || losingCurves[0] || [];
	
	// Calculate median path across all curves
	const numDays = Math.max(...equityCurves.map(c => c.length), 21);
	const median: number[] = [];
	
	for (let day = 0; day < numDays; day++) {
		const dayValues = equityCurves
			.map(curve => curve[Math.min(day, curve.length - 1)])
			.filter(v => v !== undefined);
		
		if (dayValues.length > 0) {
			const sorted = [...dayValues].sort((a, b) => a - b);
			const medianValue = sorted[Math.floor(sorted.length / 2)];
			median.push(medianValue);
		} else {
			median.push(initialBalance);
		}
	}
	
	// Convert to PnL (relative to initial balance)
	const toPnL = (curve: number[]) => curve.map(value => value - initialBalance);
	
	return {
		fastPass: toPnL(fastPass.length > 0 ? fastPass : Array.from({ length: 21 }, () => initialBalance + 3000)),
		steadyPass: toPnL(steadyPass.length > 0 ? steadyPass : Array.from({ length: 21 }, () => initialBalance + 2000)),
		slowPass: toPnL(slowPass.length > 0 ? slowPass : Array.from({ length: 21 }, () => initialBalance + 1000)),
		earlyBust: toPnL(earlyBust.length > 0 ? earlyBust : Array.from({ length: 21 }, () => initialBalance - 2000)),
		lateBust: toPnL(lateBust.length > 0 ? lateBust : Array.from({ length: 21 }, () => initialBalance - 2000)),
		median: toPnL(median),
	};
}
