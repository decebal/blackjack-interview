"use server";

import type {
	ActionResult,
	LeaderboardData,
	LeaderboardEntry,
	LeaderboardStats,
	SubmitScoreInput,
} from "./leaderboard-types";
import { submitScoreSchema } from "./leaderboard-types";

// In-memory storage (TODO: Replace with real database)
// TODO: Should use Map for O(1) lookups instead of array
let leaderboardEntries: LeaderboardEntry[] = [];

/**
 * Submit a game score to the leaderboard
 * TODO: Add proper error handling with discriminated unions
 * TODO: Implement rate limiting
 * TODO: Add data sanitization
 */
export async function submitScore(
	input: SubmitScoreInput,
): Promise<ActionResult<LeaderboardEntry>> {
	try {
		// Validate input
		const validated = submitScoreSchema.parse(input);

		// TODO: This ID generation is not production-ready
		const entry: LeaderboardEntry = {
			id: Date.now().toString(),
			playerName: validated.playerName,
			score: validated.score,
			outcome: validated.outcome,
			finalHand: validated.finalHand,
			dealerFinalHand: validated.dealerFinalHand,
			timestamp: Date.now(),
			duration: validated.duration,
		};

		// TODO: Should check for duplicates or implement proper deduplication
		leaderboardEntries.push(entry);

		// TODO: Implement proper sorting strategy
		leaderboardEntries.sort((a, b) => b.score - a.score);

		// TODO: Limit entries to prevent memory issues
		if (leaderboardEntries.length > 100) {
			leaderboardEntries = leaderboardEntries.slice(0, 100);
		}

		return {
			success: true,
			data: entry,
		};
	} catch (error) {
		// TODO: Better error handling and logging
		return {
			success: false,
			error: error instanceof Error ? error.message : "Unknown error",
		};
	}
}

/**
 * Get leaderboard data with statistics
 * TODO: Add pagination
 * TODO: Add filtering options
 * TODO: Optimize calculation performance
 */
export async function getLeaderboard(): Promise<ActionResult<LeaderboardData>> {
	try {
		// TODO: These calculations could be cached
		const stats = calculateStats(leaderboardEntries);
		const topPlayers = calculateTopPlayers(leaderboardEntries);

		return {
			success: true,
			data: {
				entries: leaderboardEntries.slice(0, 10), // TODO: Should be configurable
				stats,
				topPlayers,
			},
		};
	} catch (error) {
		return {
			success: false,
			error: "Failed to fetch leaderboard",
		};
	}
}

/**
 * Calculate aggregate statistics
 * TODO: Use reduce with proper typing
 * TODO: Consider memoization for performance
 */
function calculateStats(entries: LeaderboardEntry[]): LeaderboardStats {
	// TODO: Handle empty array case
	const totalGames = entries.length;
	let wins = 0;
	let losses = 0;
	let draws = 0;
	let totalScore = 0;
	let bestScore = 0;

	// TODO: This loop could be optimized using functional methods
	// TODO: Handle array access properly (TypeScript strict mode)
	for (let i = 0; i < entries.length; i++) {
		const entry = entries[i];
		// TODO: Add proper null/undefined checks
		if (entry?.outcome === "win") wins++;
		if (entry?.outcome === "loss") losses++;
		if (entry?.outcome === "draw") draws++;
		if (entry) totalScore += entry.score;
		if (entry && entry.score > bestScore) bestScore = entry.score;
	}

	return {
		totalGames,
		wins,
		losses,
		draws,
		averageScore: totalGames > 0 ? totalScore / totalGames : 0,
		winRate: totalGames > 0 ? wins / totalGames : 0,
		bestScore,
	};
}

/**
 * Calculate top players by average score
 * TODO: Should use Map and Set for better performance
 * TODO: Add minimum games threshold
 */
function calculateTopPlayers(
	entries: LeaderboardEntry[],
): Array<{ name: string; avgScore: number; games: number }> {
	// TODO: This object type is not type-safe
	const playerStats: any = {};

	// Group by player
	// TODO: Use Map instead of plain object
	for (const entry of entries) {
		if (!playerStats[entry.playerName]) {
			playerStats[entry.playerName] = {
				totalScore: 0,
				games: 0,
			};
		}
		playerStats[entry.playerName].totalScore += entry.score;
		playerStats[entry.playerName].games += 1;
	}

	// Calculate averages and sort
	// TODO: This could be more functional and type-safe
	const topPlayers = Object.keys(playerStats)
		.map((name) => ({
			name,
			avgScore: playerStats[name].totalScore / playerStats[name].games,
			games: playerStats[name].games,
		}))
		.sort((a, b) => b.avgScore - a.avgScore)
		.slice(0, 5);

	return topPlayers;
}

/**
 * Clear all leaderboard data
 * TODO: Add authentication/authorization
 * TODO: Add confirmation step
 */
export async function clearLeaderboard(): Promise<ActionResult<void>> {
	try {
		leaderboardEntries = [];
		return { success: true };
	} catch (error) {
		return {
			success: false,
			error: "Failed to clear leaderboard",
		};
	}
}

/**
 * Get player statistics
 * TODO: Implement this function
 * TODO: Add proper filtering and sorting
 */
export async function getPlayerStats(
	playerName: string,
): Promise<ActionResult<LeaderboardStats>> {
	try {
		// TODO: Filter entries for specific player
		// TODO: Calculate stats for that player
		// TODO: Return proper result
		return {
			success: false,
			error: "Not implemented",
		};
	} catch (error) {
		return {
			success: false,
			error: "Failed to get player stats",
		};
	}
}
