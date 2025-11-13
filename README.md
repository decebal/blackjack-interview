# Blackjack - AI-Assisted Development Challenge

A technical interview project designed to assess your ability to work effectively with AI development tools (Claude, Cursor, GitHub Copilot, etc.) to implement a simplified Blackjack game.

## 🎯 Challenge Overview

This project provides a **skeleton implementation** of a Blackjack game with:
- ✅ Complete type definitions
- ✅ Comprehensive test suite (currently failing)
- ✅ UI components ready to use
- ❌ Game logic to be implemented by **you**

**Your Goal**: Use AI tools efficiently to make all tests pass and create a working game in **under 1 hour**.

## 🛠️ Tech Stack

- **Runtime**: [Bun](https://bun.sh) - Fast all-in-one JavaScript runtime
- **Framework**: [Next.js 16](https://nextjs.org) with App Router & Server Actions
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **Testing**: `bun:test` (unit) + Playwright (e2e)
- **Linting/Formatting**: Biome.js
- **Validation**: Zod for schema validation

## 🚀 Getting Started

### Prerequisites

- [Bun](https://bun.sh) installed (`curl -fsSL https://bun.sh/install | bash`)
- AI IDE of your choice (Claude Code, Cursor, or GitHub Copilot)

### Installation

```bash
# Install dependencies
bun install

# Install Playwright browsers (for e2e tests)
bun run playwright:install

# Run unit tests (they will fail initially)
bun test

# Run tests in watch mode (recommended for TDD)
bun test --watch

# Run e2e tests
bun run test:e2e

# Start development server
bun dev

# Lint and format code
bun run lint:fix
bun run format

# Type check
bun run typecheck

# Run all quality gates (typecheck + lint + test + build)
bun run quality

# Full CI (quality gates + e2e tests)
bun run ci
```

## 📋 Game Rules

This is a simplified version of Blackjack:

### Setup
- Game uses a standard 52-card deck
- Deck is shuffled at the start of each game
- Player and dealer each get 2 cards initially
- One of the dealer's cards is hidden during the player's turn

### Card Values
- **Number cards (2-9)**: Face value
- **Face cards (J, Q, K)**: 10 points
- **Ace**: 11 points (or 1 if 11 would cause a bust)

### Gameplay
1. **Player's Turn**:
   - Choose "Hit" to draw another card
   - Choose "Stand" to end your turn
   - If total exceeds 21, you "bust" and lose immediately

2. **Dealer's Turn** (automatic):
   - Dealer must hit on 16 or less
   - Dealer must stand on 17 or more

### Winning Conditions
- If player busts (>21), dealer wins
- If dealer busts (>21), player wins
- If both stand, highest score wins
- If scores are equal, it's a draw
- **Blackjack** (Ace + 10-value card in first 2 cards) beats a regular 21

## 📁 Project Structure

```
blackjack-interview/
├── app/
│   ├── game.tsx           # Game UI component (complete)
│   ├── page.tsx           # Home page (complete)
│   ├── layout.tsx         # Root layout (complete)
│   └── globals.css        # Global styles (complete)
├── lib/
│   ├── types.ts           # Type definitions (complete)
│   ├── game.ts            # Game logic (TO IMPLEMENT)
│   └── game.test.ts       # Test suite (comprehensive)
├── biome.json             # Biome configuration
├── tailwind.config.ts     # Tailwind configuration
└── package.json           # Project dependencies
```

## ✅ What You Need to Implement

All implementation happens in **`lib/game.ts`**. Each function has:
- Clear type signatures
- JSDoc comments explaining requirements
- TODO comments with hints
- Corresponding tests in `lib/game.test.ts`

### Functions to Implement (in suggested order):

1. **`createDeck()`** - Generate all 52 cards
2. **`shuffleDeck()`** - Randomize card order
3. **`calculateHandScore()`** - Calculate hand value (tricky with Aces!)
4. **`hasBlackjack()`** - Detect natural 21
5. **`isBust()`** - Check if score > 21
6. **`initializeGame()`** - Set up initial game state
7. **`playerHit()`** - Handle player drawing a card
8. **`playerStand()`** - Handle player ending turn
9. **`dealerShouldHit()`** - Dealer decision logic
10. **`processDealerTurn()`** - Automate dealer's turn
11. **`determineWinner()`** - Calculate final result

## 🤖 Effective AI-Assisted Development

### Recommended Workflow

#### 1. **Start with TDD (Test-Driven Development)**
```bash
# Open tests in one pane
bun test --watch

# Open game.ts in another pane
# Implement functions one at a time
```

#### 2. **Use AI Tools Effectively**

**Good Prompts** (specific and contextual):
```
"Implement the createDeck function to generate all 52 cards using the Suit and Rank enums"

"Fix the calculateHandScore function to handle multiple Aces correctly - the tests are failing"

"Review my determineWinner implementation and check if I'm handling the blackjack vs regular 21 case"
```

**Less Effective Prompts**:
```
"Make the tests pass"
"Fix this"
"Write the code"
```

#### 3. **Leverage AI for**:
- Understanding test requirements
- Implementing complex logic (Ace handling)
- Debugging failing tests
- Code review and optimization
- Explaining unfamiliar concepts

#### 4. **Think Before Asking**:
- Read the test cases to understand requirements
- Check type definitions
- Review TODO comments and hints
- Try to understand the problem domain

### AI Tool-Specific Tips

#### Claude Code / Cursor
- Select relevant code before asking questions
- Use "Fix this with tests" for targeted changes
- Ask for explanations: "Why is this test failing?"

#### GitHub Copilot
- Write clear function signatures and comments
- Let Copilot suggest implementations
- Review suggestions carefully - AI can make mistakes!

## 🎓 What We're Evaluating

1. **Speed & Efficiency**: Can you complete the challenge in under 1 hour?
2. **AI Tool Proficiency**: How effectively do you use AI assistance?
3. **Test-Driven Development**: Do you follow TDD practices?
4. **Code Quality**: Is your code clean, readable, and well-structured?
5. **Problem-Solving**: Can you debug and iterate effectively?
6. **Testing**: Do all tests pass? Does the game work correctly?

## 🧪 Running Tests

```bash
# Run all tests once
bun test

# Run tests in watch mode (recommended)
bun test --watch

# Run a specific test file
bun test lib/game.test.ts
```

### Test Organization

The test suite is organized into logical groups:
- **Deck Management**: Creating and shuffling decks
- **Game Initialization**: Setting up a new game
- **Score Calculation**: Computing hand values
- **Blackjack Detection**: Identifying natural 21s
- **Bust Detection**: Checking for scores > 21
- **Player Actions**: Hit and stand mechanics
- **Dealer Logic**: Automated dealer decisions
- **Determining Winner**: Final game results

## 🐛 Common Pitfalls

1. **Ace Handling**: Multiple Aces require careful logic
2. **Blackjack vs 21**: Natural blackjack beats regular 21
3. **Immutability**: Don't mutate game state directly
4. **Dealer Logic**: Dealer behavior is automatic, not player-controlled
5. **Test Order**: Some functions depend on others working first

## 📚 Helpful Resources

- [Bun Documentation](https://bun.sh/docs)
- [Next.js App Router](https://nextjs.org/docs/app)
- [Biome.js](https://biomejs.dev)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)

## 🎯 Success Criteria

You're done when:
- ✅ All tests pass (`bun test`)
- ✅ The game UI works correctly (`bun dev`)
- ✅ Code is properly formatted (`bun run lint:fix`)
- ✅ You can play a full game of Blackjack

## 💡 Tips for Success

1. **Start simple**: Get the basic functions working first
2. **Use the tests**: They're your specification and validation
3. **Ask specific questions**: AI tools work best with context
4. **Iterate quickly**: Make small changes and test often
5. **Don't overthink**: The solution is simpler than you might think
6. **Read error messages**: They often point you to the exact issue

## 🔥 Advanced Challenges

**For Senior/Advanced Candidates**: Beyond implementing the game logic, this project contains **intentional code quality issues** and **advanced TypeScript challenges**:

### TypeScript Best Practices
- 🔍 **Find and fix** uses of `any` types throughout the codebase
- 🔍 **Improve type safety** with discriminated unions and const assertions
- 🔍 **Add immutability** with `readonly` and `ReadonlyArray`
- 🔍 **Optimize types** by replacing enums with const objects

### Modern ECMAScript
- 🔍 **Upgrade data structures** from objects/arrays to `Map`/`Set` where appropriate
- 🔍 **Refactor loops** to modern functional methods (`reduce`, `flatMap`)
- 🔍 **Add const assertions** for better type inference

### Next.js Server Actions
- 🔍 **Implement** the leaderboard feature using Server Actions (`lib/leaderboard-actions.ts`)
- 🔍 **Add proper validation** with Zod schemas
- 🔍 **Handle errors** with typed error patterns
- 🔍 **Optimize performance** with caching and better algorithms

### Code Quality
- 🔍 **Review TODO comments** - they highlight improvement opportunities
- 🔍 **Extract components** from the leaderboard page
- 🔍 **Add error boundaries** and loading states
- 🔍 **Implement memoization** for expensive calculations

See **[ADVANCED_CHALLENGES.md](./docs/ADVANCED_CHALLENGES.md)** for detailed explanations and solutions.

### Quality Gates
Run comprehensive checks with a single command:
```bash
# Check everything at once
bun run quality

# What it runs:
# - TypeScript type checking
# - Biome linting
# - All unit tests
# - Production build

# Full CI with e2e tests
bun run ci
```

## 🏆 Bonus Challenges (if time permits)

### Game Features
- Add bet sizing and chip management
- Implement "double down" action
- Add "split pairs" functionality
- Implement insurance bets
- Add animations and sound effects
- Create a multi-player mode

### Technical Features
- Implement the `getPlayerStats` function
- Add rate limiting to server actions
- Create proper error boundaries
- Add loading skeletons with Suspense
- Implement leaderboard pagination
- Add WebSocket for real-time updates

## 📤 Submitting Your Solution

When you've completed the challenge, submit your work:

```bash
# Make sure all changes are committed
git add .
git commit -m "Complete blackjack interview challenge"

# Run quality checks and submit
bun run submit
```

**What happens:**
1. ✅ Runs all quality checks (typecheck, lint, tests, build)
2. ✅ Creates a submission branch
3. ✅ Pushes to GitHub
4. ✅ Creates a Pull Request
5. ✅ Notifies the team

**Submission blocked if:**
- TypeScript errors exist
- Tests are failing
- Linting errors present
- Build fails

## 📝 After Completion

Be prepared to discuss:
- Your development process
- How you used AI tools
- Trade-offs you made
- What you would improve with more time
- How you debugged issues
- Any code quality improvements you noticed (for senior candidates)

---

## 📚 For Interviewers

**Setting up interviews:** See [QUICK_START.md](./docs/QUICK_START.md)

**Creating candidate repositories:**
```bash
bunx create-interview-copy john-doe
bunx create-interview-copy jane-smith --org mycompany
```

**Testing CLI locally (no GitHub needed):**
```bash
bun run test:cli
```

**Documentation:**
- **Interview Guide:** [INTERVIEW_GUIDE.md](./docs/INTERVIEW_GUIDE.md)
- **CLI Tool Guide:** [CLI_TOOL_GUIDE.md](./docs/CLI_TOOL_GUIDE.md)
- **Testing & Contributing:** [TESTING_AND_CONTRIBUTIONS.md](./docs/TESTING_AND_CONTRIBUTIONS.md)

---

**Good luck! Remember**: This is about demonstrating how effectively you can work with AI tools, not about memorizing Blackjack rules or algorithms. Use all available resources! 🎰
