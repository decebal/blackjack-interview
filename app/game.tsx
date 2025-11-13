"use client";

import { useState } from "react";
import {
	calculateHandScore,
	initializeGame,
	playerHit,
	playerStand,
} from "@/lib/game";
import type { Card, GameState } from "@/lib/types";
import { Rank } from "@/lib/types";

function CardComponent({ card }: { card: Card }) {
	const suitSymbols = {
		clubs: "♣",
		diamonds: "♦",
		hearts: "♥",
		spades: "♠",
	};

	const displayRank = card.rank === Rank.Ace ? "A" : card.rank;
	const isRed = card.suit === "diamonds" || card.suit === "hearts";

	return (
		<div
			className={`
        w-20 h-28 bg-white rounded-lg shadow-lg flex flex-col items-center justify-between p-2
        ${isRed ? "text-red-600" : "text-black"}
      `}
		>
			<div className="text-lg font-bold">{displayRank}</div>
			<div className="text-3xl">{suitSymbols[card.suit]}</div>
			<div className="text-lg font-bold">{displayRank}</div>
		</div>
	);
}

function CardBack() {
	return (
		<div className="w-20 h-28 bg-blue-900 rounded-lg shadow-lg flex items-center justify-center border-4 border-blue-700">
			<div className="text-white text-4xl">?</div>
		</div>
	);
}

export default function Game() {
	const [gameState, setGameState] = useState<GameState>(initializeGame());

	const handleHit = () => {
		const newState = playerHit(gameState);
		setGameState(newState);
	};

	const handleStand = () => {
		const newState = playerStand(gameState);
		// TODO: Process dealer's turn automatically
		setGameState(newState);
	};

	const handleReset = () => {
		setGameState(initializeGame());
	};

	const playerScore = calculateHandScore(gameState.playerHand);
	const dealerScore = calculateHandScore(gameState.dealerHand);
	const isPlayerTurn = gameState.turn === "player_turn";
	const isGameOver = gameState.turn === "game_over";

	return (
		<div className="min-h-screen flex flex-col items-center justify-center p-8">
			<h1 className="text-4xl font-bold mb-8">Blackjack</h1>

			{/* Dealer's Hand */}
			<div className="mb-12">
				<h2 className="text-2xl mb-4">
					Dealer {!isPlayerTurn && `(${dealerScore})`}
				</h2>
				<div className="flex gap-2">
					{gameState.dealerHand.map((card, index) => (
						<div key={`dealer-${card.suit}-${card.rank}-${index}`}>
							{isPlayerTurn && index === 0 ? (
								<CardBack />
							) : (
								<CardComponent card={card} />
							)}
						</div>
					))}
				</div>
			</div>

			{/* Game Result */}
			{isGameOver && (
				<div className="mb-8 text-3xl font-bold">
					{gameState.result === "player_win" && "🎉 You Win!"}
					{gameState.result === "dealer_win" && "😞 Dealer Wins"}
					{gameState.result === "draw" && "🤝 Push (Draw)"}
				</div>
			)}

			{/* Player's Hand */}
			<div className="mb-8">
				<h2 className="text-2xl mb-4">You ({playerScore})</h2>
				<div className="flex gap-2">
					{gameState.playerHand.map((card, index) => (
						<CardComponent
							key={`player-${card.suit}-${card.rank}-${index}`}
							card={card}
						/>
					))}
				</div>
			</div>

			{/* Actions */}
			<div className="flex gap-4">
				<button
					type="button"
					onClick={handleHit}
					disabled={!isPlayerTurn}
					className="px-6 py-3 bg-blue-600 hover:bg-blue-700 disabled:bg-gray-400 rounded-lg font-bold"
				>
					Hit
				</button>
				<button
					type="button"
					onClick={handleStand}
					disabled={!isPlayerTurn}
					className="px-6 py-3 bg-yellow-600 hover:bg-yellow-700 disabled:bg-gray-400 rounded-lg font-bold"
				>
					Stand
				</button>
				<button
					type="button"
					onClick={handleReset}
					className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-bold"
				>
					New Game
				</button>
			</div>

			{/* Debug Info */}
			<div className="mt-8 text-sm opacity-50">
				<p>Cards in deck: {gameState.deck.length}</p>
				<p>Turn: {gameState.turn}</p>
			</div>
		</div>
	);
}
