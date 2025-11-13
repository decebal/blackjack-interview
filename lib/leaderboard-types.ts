import { z } from "zod";

// TODO: This could use const assertion for better type inference
export const GameOutcome = {
	WIN: "win",
	LOSS: "loss",
	DRAW: "draw",
};

// TODO: Consider using discriminated unions for better type safety
export type LeaderboardEntry = {
	id: string;
	playerName: string;
	score: number;
	outcome: string; // TODO: Should this be more specific?
	finalHand: any[]; // TODO: Type this properly
	dealerFinalHand: any[]; // TODO: Type this properly
	timestamp: number;
	duration?: number; // in seconds
};

// TODO: Consider readonly for immutability
export type LeaderboardStats = {
	totalGames: number;
	wins: number;
	losses: number;
	draws: number;
	averageScore: number;
	winRate: number;
	bestScore: number;
};

// Form validation schema
// TODO: Could be more strict with refinements
export const submitScoreSchema = z.object({
	playerName: z.string().min(1).max(50),
	score: z.number().int().positive(),
	outcome: z.string(),
	finalHand: z.array(z.any()), // TODO: Should validate card structure
	dealerFinalHand: z.array(z.any()),
	duration: z.number().int().positive().optional(),
});

export type SubmitScoreInput = z.infer<typeof submitScoreSchema>;

// Server action return types
// TODO: Consider using a Result type pattern
export type ActionResult<T> = {
	success: boolean;
	data?: T;
	error?: string;
};

// TODO: Could use Map instead of array for better lookup performance
export type LeaderboardData = {
	entries: LeaderboardEntry[];
	stats: LeaderboardStats;
	topPlayers: Array<{ name: string; avgScore: number; games: number }>;
};
