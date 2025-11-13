import { describe, expect, test } from "bun:test";
import {
	calculateHandScore,
	createDeck,
	dealerShouldHit,
	determineWinner,
	hasBlackjack,
	initializeGame,
	isBust,
	playerHit,
	playerStand,
	shuffleDeck,
} from "./game";
import type { Card, Hand } from "./types";
import { Rank, Suit } from "./types";

describe("Deck Management", () => {
	test("createDeck should return a deck of 52 cards", () => {
		const deck = createDeck();
		expect(deck.length).toBe(52);
	});

	test("createDeck should contain all 4 suits", () => {
		const deck = createDeck();
		const suits = deck.map((card) => card.suit);
		expect(suits).toContain(Suit.Clubs);
		expect(suits).toContain(Suit.Diamonds);
		expect(suits).toContain(Suit.Hearts);
		expect(suits).toContain(Suit.Spades);
	});

	test("createDeck should contain 13 ranks per suit", () => {
		const deck = createDeck();
		const clubs = deck.filter((card) => card.suit === Suit.Clubs);
		expect(clubs.length).toBe(13);
	});

	test("shuffleDeck should return a deck with the same cards", () => {
		const deck = createDeck();
		const shuffled = shuffleDeck(deck);
		expect(shuffled.length).toBe(deck.length);
	});

	test("shuffleDeck should randomize the order", () => {
		const deck = createDeck();
		const shuffled1 = shuffleDeck([...deck]);
		const shuffled2 = shuffleDeck([...deck]);
		// Very unlikely to get the same shuffle twice
		expect(shuffled1).not.toEqual(shuffled2);
	});
});

describe("Game Initialization", () => {
	test("initializeGame should deal 2 cards to player", () => {
		const game = initializeGame();
		expect(game.playerHand.length).toBe(2);
	});

	test("initializeGame should deal 2 cards to dealer", () => {
		const game = initializeGame();
		expect(game.dealerHand.length).toBe(2);
	});

	test("initializeGame should have 48 cards remaining in deck", () => {
		const game = initializeGame();
		expect(game.deck.length).toBe(48);
	});

	test("initializeGame should start with player's turn", () => {
		const game = initializeGame();
		expect(game.turn).toBe("player_turn");
	});

	test("initializeGame should start with no result", () => {
		const game = initializeGame();
		expect(game.result).toBe("no_result");
	});
});

describe("Score Calculation", () => {
	test("should calculate score for numbered cards", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Five },
			{ suit: Suit.Diamonds, rank: Rank.Seven },
		];
		expect(calculateHandScore(hand)).toBe(12);
	});

	test("should calculate score for face cards as 10", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.King },
			{ suit: Suit.Diamonds, rank: Rank.Queen },
		];
		expect(calculateHandScore(hand)).toBe(20);
	});

	test("should calculate Ace as 11 when it doesn't cause bust", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
		];
		expect(calculateHandScore(hand)).toBe(20);
	});

	test("should calculate Ace as 1 when 11 would cause bust", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
			{ suit: Suit.Hearts, rank: Rank.Five },
		];
		expect(calculateHandScore(hand)).toBe(15);
	});

	test("should handle multiple Aces correctly", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.Ace },
			{ suit: Suit.Hearts, rank: Rank.Nine },
		];
		expect(calculateHandScore(hand)).toBe(21);
	});

	test("should handle three Aces", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.Ace },
			{ suit: Suit.Hearts, rank: Rank.Ace },
		];
		expect(calculateHandScore(hand)).toBe(13);
	});

	test("should calculate blackjack as 21", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.King },
		];
		expect(calculateHandScore(hand)).toBe(21);
	});
});

describe("Blackjack Detection", () => {
	test("should detect blackjack with Ace and 10", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.Ten },
		];
		expect(hasBlackjack(hand)).toBe(true);
	});

	test("should detect blackjack with Ace and face card", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.King },
		];
		expect(hasBlackjack(hand)).toBe(true);
	});

	test("should not detect blackjack with more than 2 cards", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.Five },
			{ suit: Suit.Hearts, rank: Rank.Five },
		];
		expect(hasBlackjack(hand)).toBe(false);
	});

	test("should not detect blackjack with 21 but not Ace+10", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Seven },
			{ suit: Suit.Diamonds, rank: Rank.Seven },
			{ suit: Suit.Hearts, rank: Rank.Seven },
		];
		expect(hasBlackjack(hand)).toBe(false);
	});
});

describe("Bust Detection", () => {
	test("should detect bust when score exceeds 21", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.King },
			{ suit: Suit.Diamonds, rank: Rank.Queen },
			{ suit: Suit.Hearts, rank: Rank.Five },
		];
		expect(isBust(hand)).toBe(true);
	});

	test("should not detect bust when score is 21", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.King },
			{ suit: Suit.Diamonds, rank: Rank.Queen },
			{ suit: Suit.Hearts, rank: Rank.Ace },
		];
		expect(isBust(hand)).toBe(false);
	});

	test("should not detect bust when score is under 21", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.King },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
		];
		expect(isBust(hand)).toBe(false);
	});
});

describe("Player Actions", () => {
	test("playerHit should add a card to player's hand", () => {
		const game = initializeGame();
		const initialHandSize = game.playerHand.length;
		const newGame = playerHit(game);
		expect(newGame.playerHand.length).toBe(initialHandSize + 1);
	});

	test("playerHit should reduce deck size by 1", () => {
		const game = initializeGame();
		const initialDeckSize = game.deck.length;
		const newGame = playerHit(game);
		expect(newGame.deck.length).toBe(initialDeckSize - 1);
	});

	test("playerHit should change turn to dealer if player busts", () => {
		const game = initializeGame();
		// Force a bust scenario
		game.playerHand = [
			{ suit: Suit.Clubs, rank: Rank.King },
			{ suit: Suit.Diamonds, rank: Rank.Queen },
		];
		game.deck = [{ suit: Suit.Hearts, rank: Rank.Five }, ...game.deck];
		const newGame = playerHit(game);
		expect(newGame.turn).toBe("game_over");
	});

	test("playerStand should change turn to dealer", () => {
		const game = initializeGame();
		const newGame = playerStand(game);
		expect(newGame.turn).toBe("dealer_turn");
	});
});

describe("Dealer Logic", () => {
	test("dealerShouldHit should return true when score is 16 or less", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Six },
		];
		expect(dealerShouldHit(hand)).toBe(true);
	});

	test("dealerShouldHit should return false when score is 17 or more", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Seven },
		];
		expect(dealerShouldHit(hand)).toBe(false);
	});

	test("dealerShouldHit should return false when score is 18", () => {
		const hand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Eight },
		];
		expect(dealerShouldHit(hand)).toBe(false);
	});
});

describe("Determining Winner", () => {
	test("should return dealer_win when player busts", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.King },
			{ suit: Suit.Diamonds, rank: Rank.Queen },
			{ suit: Suit.Hearts, rank: Rank.Five },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("dealer_win");
	});

	test("should return player_win when dealer busts", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.King },
			{ suit: Suit.Diamonds, rank: Rank.Queen },
			{ suit: Suit.Hearts, rank: Rank.Five },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("player_win");
	});

	test("should return player_win when player has higher score", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Seven },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("player_win");
	});

	test("should return dealer_win when dealer has higher score", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Seven },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("dealer_win");
	});

	test("should return player_win when player has blackjack and dealer has 21", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.King },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Seven },
			{ suit: Suit.Diamonds, rank: Rank.Seven },
			{ suit: Suit.Hearts, rank: Rank.Seven },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("player_win");
	});

	test("should return dealer_win when dealer has blackjack and player has 21", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Seven },
			{ suit: Suit.Diamonds, rank: Rank.Seven },
			{ suit: Suit.Hearts, rank: Rank.Seven },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.King },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("dealer_win");
	});

	test("should return draw when both have equal scores", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ten },
			{ suit: Suit.Diamonds, rank: Rank.Nine },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Spades, rank: Rank.Ten },
			{ suit: Suit.Hearts, rank: Rank.Nine },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("draw");
	});

	test("should return draw when both have blackjack", () => {
		const playerHand: Hand = [
			{ suit: Suit.Clubs, rank: Rank.Ace },
			{ suit: Suit.Diamonds, rank: Rank.King },
		];
		const dealerHand: Hand = [
			{ suit: Suit.Spades, rank: Rank.Ace },
			{ suit: Suit.Hearts, rank: Rank.Queen },
		];
		expect(determineWinner(playerHand, dealerHand)).toBe("draw");
	});
});
