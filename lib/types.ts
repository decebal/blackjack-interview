// TODO: Consider using const assertion for better type inference and tree-shaking
export enum Suit {
	Clubs = "clubs",
	Diamonds = "diamonds",
	Hearts = "hearts",
	Spades = "spades",
}

// TODO: Consider using const assertion for better type inference
export enum Rank {
	Ace = "ace",
	Two = "2",
	Three = "3",
	Four = "4",
	Five = "5",
	Six = "6",
	Seven = "7",
	Eight = "8",
	Nine = "9",
	Ten = "10",
	Jack = "jack",
	Queen = "queen",
	King = "king",
}

// TODO: Should Card be readonly to prevent mutation?
export type Card = {
	suit: Suit;
	rank: Rank;
};

// TODO: Consider using ReadonlyArray for immutability
export type Deck = Card[];

// TODO: Consider using ReadonlyArray for immutability
export type Hand = Card[];

// TODO: Could use const assertion for literal types
export type GameResult = "player_win" | "dealer_win" | "draw" | "no_result";

export type Turn = "player_turn" | "dealer_turn" | "game_over";

// TODO: Consider making this immutable with readonly
// TODO: Could use discriminated unions for better type safety based on turn
export type GameState = {
	deck: Deck;
	playerHand: Hand;
	dealerHand: Hand;
	turn: Turn;
	result: GameResult;
};

// Card value lookup - TODO: Could use Map for O(1) lookup instead of enum/object
export const CARD_VALUES = {
	[Rank.Ace]: 11, // or 1
	[Rank.Two]: 2,
	[Rank.Three]: 3,
	[Rank.Four]: 4,
	[Rank.Five]: 5,
	[Rank.Six]: 6,
	[Rank.Seven]: 7,
	[Rank.Eight]: 8,
	[Rank.Nine]: 9,
	[Rank.Ten]: 10,
	[Rank.Jack]: 10,
	[Rank.Queen]: 10,
	[Rank.King]: 10,
}; // TODO: Should this be 'as const' for better type inference?

// TODO: Consider using Set for unique suits instead of array
export const ALL_SUITS = [Suit.Clubs, Suit.Diamonds, Suit.Hearts, Suit.Spades];

// TODO: Consider using Set for unique ranks instead of array
export const ALL_RANKS = [
	Rank.Ace,
	Rank.Two,
	Rank.Three,
	Rank.Four,
	Rank.Five,
	Rank.Six,
	Rank.Seven,
	Rank.Eight,
	Rank.Nine,
	Rank.Ten,
	Rank.Jack,
	Rank.Queen,
	Rank.King,
];
