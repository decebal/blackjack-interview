# AI Prompts Guide for Blackjack Challenge

This guide provides effective prompts you can use with AI tools (Claude, Cursor, GitHub Copilot, etc.) to complete the Blackjack challenge efficiently.

## 🎯 General Strategy

1. **Start with understanding** - Ask AI to explain concepts you're unsure about
2. **Implement incrementally** - Focus on one function at a time
3. **Use tests as specification** - Reference specific test cases in your prompts
4. **Debug systematically** - Share error messages and ask for specific fixes
5. **Review and optimize** - Ask AI to review your implementation

## 📝 Example Prompts by Function

### 1. Getting Started

```
"Explain the structure of this Blackjack project and what I need to implement"

"Show me the order I should implement the functions in lib/game.ts and why"

"What are the trickiest parts of implementing Blackjack, especially around Ace handling?"
```

### 2. Deck Management

```
"Implement the createDeck function to generate all 52 cards using the Suit and Rank enums defined in types.ts"

"Write a shuffleDeck function using the Fisher-Yates algorithm that doesn't mutate the original deck"

"The shuffleDeck tests are failing because it's not actually randomizing - fix the implementation"
```

### 3. Score Calculation

```
"Implement calculateHandScore to handle basic card values (2-10, face cards)"

"Update calculateHandScore to handle Aces - they should be 11 unless that causes a bust, then use 1"

"My calculateHandScore fails the test with multiple Aces. Here's my current implementation: [paste code]. How do I fix it?"

"Explain why this test is failing: 'should handle three Aces' - what should the score be and why?"
```

### 4. Game State Functions

```
"Implement hasBlackjack - it should return true only for a 2-card hand that totals 21"

"Write the isBust function - it should check if a hand's score exceeds 21"

"Implement initializeGame that creates a shuffled deck, deals 2 cards to player and dealer, and returns proper GameState"
```

### 5. Player Actions

```
"Implement playerHit - it should draw a card from the deck, add it to player's hand, and check for bust"

"The playerHit function should update the game state to game_over if the player busts - fix my implementation"

"Implement playerStand - it should change the turn from player_turn to dealer_turn"

"Why is the playerHit test failing? Here's the error: [paste error message]"
```

### 6. Dealer Logic

```
"Implement dealerShouldHit - dealer must hit on 16 or less, stand on 17 or more"

"Write processDealerTurn that automatically plays the dealer's hand according to blackjack rules"

"The dealer isn't drawing cards when it should - debug this processDealerTurn implementation: [paste code]"
```

### 7. Winner Determination

```
"Implement determineWinner to handle all winning conditions: bust, score comparison, and draws"

"Update determineWinner to handle the special case where blackjack beats a regular 21"

"This test is failing: 'should return player_win when player has blackjack and dealer has 21'. What's the logic?"

"Review my complete determineWinner implementation and check if I'm missing any edge cases"
```

## 🐛 Debugging Prompts

### When Tests Fail

```
"This test is failing: [test name]. Here's the error: [error message]. What's wrong?"

"All my Ace-related tests are failing. Here's my calculateHandScore: [paste code]. How do I fix it?"

"The shuffleDeck test expects random order but mine always returns the same. Why?"

"I'm getting 'undefined' for card values. Here's my createDeck implementation: [paste code]"
```

### Understanding Error Messages

```
"What does this TypeScript error mean: [paste error]"

"I'm getting 'Cannot read property of undefined' in playerHit. How do I debug this?"

"The test expects 48 cards in deck after initialization but I have 52. Where's my mistake?"
```

## 🔍 Code Review Prompts

```
"Review my complete game.ts implementation and suggest improvements"

"Is my Ace handling logic correct? Here's my approach: [explain/paste code]"

"Check if I'm mutating state incorrectly in this function: [paste code]"

"Does my implementation handle all edge cases for determining the winner?"

"Are there any bugs or performance issues in this code: [paste code]"
```

## 💡 Understanding Prompts

### Game Rules

```
"Explain how Aces work in Blackjack when you have multiple Aces"

"What's the difference between blackjack and a regular 21?"

"When exactly should the dealer stop drawing cards?"

"What happens if both player and dealer bust?"
```

### TypeScript/Testing

```
"Explain the GameState type and what each property represents"

"How does bun:test work? What are describe, test, and expect?"

"How do I properly update immutable state in TypeScript?"

"What's the correct way to copy an array without mutating the original?"
```

## 🚀 Optimization Prompts

```
"Can this function be simplified? [paste code]"

"Is there a more efficient way to implement shuffleDeck?"

"Review my code for TypeScript best practices"

"Are there any redundant calculations I can optimize?"
```

## 🎨 UI Enhancement Prompts (Bonus)

```
"Add a visual animation when a card is dealt"

"Improve the styling of the card components with better shadows and colors"

"Add a game statistics panel showing wins/losses/draws"

"Implement a betting system with chip management"
```

## ⚠️ Prompts to Avoid

Don't use vague prompts like:
- ❌ "Fix this"
- ❌ "Make it work"
- ❌ "Do the assignment"
- ❌ "Write the code"
- ❌ "Just complete everything"

These don't give the AI enough context and you won't learn as much.

## 🎯 Progressive Prompting Strategy

### Level 1: Understand
```
"Explain what [function name] needs to do according to the tests"
```

### Level 2: Guide
```
"Give me pseudocode for implementing [function name]"
```

### Level 3: Implement
```
"Implement [function name] based on these requirements: [list requirements]"
```

### Level 4: Debug
```
"This test fails: [test name]. Here's my code: [paste]. What's wrong?"
```

### Level 5: Optimize
```
"Review and improve this implementation: [paste code]"
```

## 🧪 Testing Workflow Prompts

```
"Run the tests and explain which ones are failing and why"

"Show me the tests for calculateHandScore and explain what each one is checking"

"I've implemented createDeck and shuffleDeck. Which function should I tackle next?"

"All tests pass except the winner determination ones. What should I focus on?"
```

## 🎓 Learning-Focused Prompts

Use these to maximize learning:

```
"Explain WHY this solution works: [paste code]"

"What would happen if I did [alternative approach] instead?"

"What are the pros and cons of this implementation approach?"

"Help me understand this algorithm step by step: [paste code]"
```

## 💬 Conversation Flow Example

Here's how a successful implementation conversation might go:

```
1. "Explain the calculateHandScore function requirements based on the tests"
   [AI explains the requirements]

2. "Give me a plan for implementing calculateHandScore with Ace handling"
   [AI provides pseudocode/plan]

3. "Here's my implementation: [paste code]. Does this handle all cases?"
   [AI reviews and suggests improvements]

4. "This test fails: 'should handle three Aces'. Why?"
   [AI explains the issue]

5. "Help me fix the Ace counting logic"
   [AI provides corrected code]

6. "Explain why this fix works"
   [AI explains the solution]
```

## 🏆 Tips for Effective AI Collaboration

1. **Be specific**: Include function names, test names, and error messages
2. **Provide context**: Share relevant code, types, and test cases
3. **Ask for explanations**: Don't just copy code, understand it
4. **Iterate**: Start with a basic implementation, then refine
5. **Test frequently**: Run tests after each change
6. **Learn patterns**: Understand solutions so you can apply them elsewhere

## 📋 Quick Reference Checklist

Before asking for help:
- [ ] Read the test cases for the function
- [ ] Check the type definitions
- [ ] Review the TODO comments
- [ ] Look at the error message (if any)
- [ ] Think about what you're trying to achieve

When asking for help:
- [ ] Specify which function you're working on
- [ ] Include relevant test names
- [ ] Share error messages if applicable
- [ ] Paste your current implementation
- [ ] Explain what you've tried

---

**Remember**: The goal is not just to complete the challenge, but to demonstrate effective collaboration with AI tools. Good prompts show you understand the problem and can clearly communicate with AI assistants!
