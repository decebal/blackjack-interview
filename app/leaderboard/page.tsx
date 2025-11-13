"use client";

import { useEffect, useState } from "react";
import { getLeaderboard } from "@/lib/leaderboard-actions";
import type { LeaderboardData } from "@/lib/leaderboard-types";

// TODO: Extract these into separate components for better organization
// TODO: Add proper error boundaries
// TODO: Implement loading states with Suspense

export default function LeaderboardPage() {
	// TODO: This could use a more sophisticated state management approach
	const [data, setData] = useState<LeaderboardData | null>(null);
	const [loading, setLoading] = useState(true);
	const [error, setError] = useState<string | null>(null);

	useEffect(() => {
		// TODO: This could be optimized with SWR or React Query
		// TODO: Add proper error handling and retry logic
		async function fetchData() {
			try {
				const result = await getLeaderboard();
				if (result.success && result.data) {
					setData(result.data);
				} else {
					setError(result.error || "Failed to load leaderboard");
				}
			} catch (err) {
				setError("Failed to load leaderboard");
			} finally {
				setLoading(false);
			}
		}

		fetchData();
	}, []);

	// TODO: Better loading state UI
	if (loading) {
		return <div className="p-8">Loading...</div>;
	}

	// TODO: Better error state UI
	if (error) {
		return <div className="p-8 text-red-500">{error}</div>;
	}

	// TODO: Handle null case better
	if (!data) {
		return <div className="p-8">No data available</div>;
	}

	return (
		<div className="min-h-screen p-8">
			<div className="max-w-6xl mx-auto">
				<h1 className="text-4xl font-bold mb-8">Leaderboard</h1>

				{/* Stats Section - TODO: Extract to component */}
				<div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
					<StatCard label="Total Games" value={data.stats.totalGames} />
					<StatCard
						label="Win Rate"
						value={`${(data.stats.winRate * 100).toFixed(1)}%`}
					/>
					<StatCard label="Best Score" value={data.stats.bestScore} />
					<StatCard label="Wins" value={data.stats.wins} />
					<StatCard label="Losses" value={data.stats.losses} />
					<StatCard label="Draws" value={data.stats.draws} />
				</div>

				{/* Top Players - TODO: Extract to component */}
				<div className="mb-8">
					<h2 className="text-2xl font-bold mb-4">Top Players</h2>
					<div className="bg-green-700 rounded-lg p-4">
						{/* TODO: Handle empty state */}
						{data.topPlayers.map((player, index) => (
							<div
								key={player.name}
								className="flex justify-between items-center py-2 border-b border-green-600 last:border-0"
							>
								<div className="flex items-center gap-4">
									<span className="text-2xl font-bold">#{index + 1}</span>
									<span>{player.name}</span>
								</div>
								<div className="text-right">
									<div className="font-bold">
										{player.avgScore.toFixed(1)} avg
									</div>
									<div className="text-sm opacity-75">{player.games} games</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Recent Games - TODO: Extract to component */}
				<div>
					<h2 className="text-2xl font-bold mb-4">Recent Games</h2>
					<div className="bg-green-700 rounded-lg p-4">
						{/* TODO: Handle empty state */}
						{/* TODO: Add pagination */}
						{data.entries.map((entry) => (
							<div
								key={entry.id}
								className="flex justify-between items-center py-3 border-b border-green-600 last:border-0"
							>
								<div>
									<div className="font-bold">{entry.playerName}</div>
									<div className="text-sm opacity-75">
										{new Date(entry.timestamp).toLocaleString()}
									</div>
								</div>
								<div className="text-right">
									<div className="font-bold text-lg">{entry.score}</div>
									<div
										className={`text-sm ${
											entry.outcome === "win"
												? "text-green-400"
												: entry.outcome === "loss"
													? "text-red-400"
													: "text-yellow-400"
										}`}
									>
										{entry.outcome.toUpperCase()}
									</div>
								</div>
							</div>
						))}
					</div>
				</div>

				{/* Back to Game Link */}
				<div className="mt-8">
					<a
						href="/"
						className="inline-block px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-bold"
					>
						← Back to Game
					</a>
				</div>
			</div>
		</div>
	);
}

// TODO: This component could be more reusable with better prop types
// TODO: Add proper TypeScript for the value prop (number | string union)
function StatCard({ label, value }: { label: string; value: any }) {
	return (
		<div className="bg-green-700 rounded-lg p-6">
			<div className="text-sm opacity-75 mb-2">{label}</div>
			<div className="text-3xl font-bold">{value}</div>
		</div>
	);
}
