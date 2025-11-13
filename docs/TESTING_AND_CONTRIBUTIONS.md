# Testing and Contributions Guide

This document explains the testing infrastructure, quality gates, and how to contribute to this interview template.

## Table of Contents

- [Project State](#project-state)
- [Testing Infrastructure](#testing-infrastructure)
- [Quality Gates](#quality-gates)
- [CLI Tool](#cli-tool)
- [Contributing](#contributing)
- [Troubleshooting](#troubleshooting)

---

## Project State

This is an **interview template** designed for candidates to implement blackjack game logic.

### What's Implemented ✅

- **UI Components**: Full React/Next.js UI with card display, buttons, and game state
- **Type Definitions**: Complete TypeScript types for game state, cards, hands
- **Test Suite**: 39 unit tests + 11 e2e tests covering all game logic
- **Example Data**: Sample cards in `initializeGame()` for UI demonstration
- **Quality Pipeline**: TypeScript, linting, formatting, testing, building

### What's NOT Implemented ❌ (Candidate Tasks)

All functions in `lib/game.ts` are stubs returning default values:
- `createDeck()` - Returns empty array
- `shuffleDeck()` - Returns unshuffled deck
- `calculateHandScore()` - Returns 0
- `hasBlackjack()` - Returns false
- `isBust()` - Returns false
- `dealerShouldHit()` - Returns false
- `playerHit()` - Returns unchanged state
- `playerStand()` - Returns unchanged state
- `determineWinner()` - Returns "no_result"

### Expected Test Results

When you run the test suite on the template:

```bash
bun run ci
```

**Expected Output:**
```
✅ TypeScript:  PASS (0 errors)
✅ Linting:     PASS (0 errors)
❌ Unit Tests:  FAIL (9 pass, 30 fail out of 39 tests)
⏭️  Build:      SKIPPED (tests fail first)
✅ E2E Tests:   PASS (11/11) - when run separately
```

This is **intentional**. The template shows a working UI with failing unit tests as a guide for candidates.

---

## Testing Infrastructure

### Unit Tests (`lib/game.test.ts`)

- **Location**: `lib/game.test.ts`
- **Framework**: Bun's built-in test runner
- **Count**: 39 tests
- **Run**: `bun test ./lib ./app`

**Test Configuration** (`bunfig.toml`):
```toml
[test]
# Exclude e2e directory - e2e tests run separately via Playwright
exclude = ["e2e"]
```

**Test Categories:**
1. Deck Management (4 tests)
2. Game Initialization (3 tests)
3. Score Calculation (6 tests)
4. Blackjack Detection (5 tests)
5. Bust Detection (4 tests)
6. Player Actions (4 tests)
7. Dealer Logic (4 tests)
8. Winner Determination (9 tests)

### E2E Tests (`e2e/game.spec.ts`)

- **Location**: `e2e/game.spec.ts`
- **Framework**: Playwright
- **Count**: 11 tests
- **Run**: `bun run test:e2e`

**What E2E Tests Verify:**

These tests verify the **UI structure**, NOT game logic:

1. Page loads with "Blackjack" title
2. Player and dealer sections are visible
3. Player score is displayed (even if 0)
4. Hit, Stand, and New Game buttons exist and are enabled
5. Debug info shows deck size and turn state
6. Proper button layout
7. Card areas with flex layout exist
8. New Game button is clickable

**Why UI-only?** The game logic is unimplemented (by design), so we can't test gameplay. E2E tests ensure the UI is properly structured for candidates to work with.

### Test Separation

**Unit tests** (`.test.ts` files):
- Test game logic functions
- Run via `bun test`
- Configured in `bunfig.toml`

**E2E tests** (`.spec.ts` files):
- Test UI interactions
- Run via Playwright
- Configured in `playwright.config.ts`
- Located in `e2e/` directory

---

## Quality Gates

### Quality Command

```bash
bun run quality
```

Runs in sequence:
1. **TypeScript** (`tsc --noEmit`) - Type checking
2. **Linting** (`biome check .`) - Code quality
3. **Unit Tests** (`bun test ./lib ./app`) - Logic verification
4. **Build** (`next build`) - Production build

### CI Command

```bash
bun run ci
```

Runs:
1. All quality checks (above)
2. **E2E Tests** (`playwright test`) - UI verification

### Individual Commands

```bash
# TypeScript type checking
bun run typecheck

# Linting (report only)
bun run lint

# Linting with auto-fix
bun run lint:fix

# Code formatting
bun run format

# Unit tests
bun test

# Unit tests (watch mode)
bun run test:watch

# E2E tests
bun run test:e2e

# E2E tests (headed mode - see browser)
bun run test:e2e:headed

# E2E tests (UI mode - interactive)
bun run test:e2e:ui

# Build
bun run build
```

### Linting Configuration (`biome.json`)

Biome is configured to allow intentional patterns in this interview template:

```json
{
  "linter": {
    "rules": {
      "suspicious": {
        "noExplicitAny": "off",        // TODOs marked for candidates
        "noUnknownAtRules": "off"      // Tailwind CSS support
      },
      "correctness": {
        "noUnusedImports": "off",      // Candidates will use them
        "noUnusedVariables": "off",    // Candidates will use them
        "noUnusedFunctionParameters": "off"  // Candidates will use them
      }
    }
  },
  "css": {
    "parser": {
      "tailwindDirectives": true       // Tailwind v4 support
    }
  }
}
```

---

## CLI Tool

### Interview Setup CLI

Create interview repositories for candidates without copying internal files.

**Location**: `bin/cli.ts`

**Usage:**
```bash
# Show help
bun run setup:interview --help

# Create interview repo (requires GitHub CLI authentication)
bunx create-interview-copy john-doe

# Create in organization
bunx create-interview-copy jane-smith --org mycompany

# Skip adding collaborators
bunx create-interview-copy bob-jones --no-collaborators
```

**What it does:**
1. Creates private GitHub repository
2. Copies files (excluding internal/solution files)
3. Adds team members as collaborators
4. Modifies package.json (removes `bin`, `setup:interview` script)
5. Adds candidate information to README

**Excluded from copy:**
- `.git/` - Git history
- `node_modules/` - Dependencies
- `bin/` - CLI tool itself
- `scripts/` - Setup scripts
- `SOLUTION.md` - Solution documentation
- `ENHANCEMENTS_SUMMARY.md` - Internal notes
- Build artifacts (`.next/`, `dist/`, etc.)

### CLI Simulation Script

Test what the CLI would create **without GitHub authentication**.

**Location**: `scripts/test-cli-simulation.sh`

**Usage:**
```bash
# Test CLI with default name
bun run test:cli

# Test with custom candidate name
bun run test:cli jane-smith

# Or run directly
./scripts/test-cli-simulation.sh jane-smith
```

**What it creates:**
- `/tmp/blackjack-interview-[candidate-name]/` - Test repository
- Same file structure as actual CLI would create
- Modified package.json
- Candidate info in README

**Verify the test copy:**
```bash
cd /tmp/blackjack-interview-test-candidate
bun install
bun run quality          # Should fail on unit tests (expected)
bun run playwright:install
bun run test:e2e         # Should pass (11/11)
```

---

## Contributing

### Before Making Changes

Always test your changes affect the created repository correctly:

```bash
# 1. Make your changes to code/tests/CLI
git add .
git commit -m "Your changes"

# 2. Test the current repository
bun run ci

# 3. Test what would be created for candidates
bun run test:cli

# 4. Verify the test copy works
cd /tmp/blackjack-interview-test-candidate
bun install
bun run quality
bun run test:e2e
```

### Adding Unit Tests

Location: `lib/game.test.ts`

**Guidelines:**
1. Tests should verify game logic, not implementation details
2. Use descriptive test names: "should [expected behavior]"
3. Group related tests in `describe()` blocks
4. All tests will FAIL initially (template state)
5. Tests should PASS when candidates implement correctly

**Example:**
```typescript
describe("Score Calculation", () => {
  test("should calculate score for numbered cards", () => {
    const hand: Hand = [
      { suit: Suit.Clubs, rank: Rank.Five },
      { suit: Suit.Diamonds, rank: Rank.Seven },
    ];
    expect(calculateHandScore(hand)).toBe(12);
  });
});
```

### Adding E2E Tests

Location: `e2e/game.spec.ts`

**Guidelines:**
1. Test UI structure, NOT game logic
2. Tests should work with stub implementations
3. Use descriptive test names
4. All E2E tests should PASS on template

**Example:**
```typescript
test("should have Hit button", async ({ page }) => {
  const hitButton = page.locator("button:has-text('Hit')");
  await expect(hitButton).toBeVisible();
  await expect(hitButton).toBeEnabled();
});
```

**Don't test:**
- ❌ Actual card dealing (game logic not implemented)
- ❌ Score calculation correctness
- ❌ Win/loss results
- ❌ Dealer behavior

**Do test:**
- ✅ UI elements exist
- ✅ Buttons are present and enabled
- ✅ Sections are visible
- ✅ Layout structure

### Modifying the CLI

Location: `bin/cli.ts`

**After changes:**
1. Test TypeScript compilation: `bun run typecheck`
2. Test CLI simulation: `bun run test:cli`
3. Verify package.json cleanup works
4. Update `excludePatterns` array (lines 167-181) if needed
5. Update simulation script if exclusion patterns change

**Exclusion Pattern Sync:**

These must stay in sync:
- `bin/cli.ts:167-181` - CLI exclusions
- `scripts/test-cli-simulation.sh:49-60` - Simulation exclusions

### Updating Dependencies

```bash
# Add new dependency
bun add <package>

# Add new dev dependency
bun add -D <package>

# Test it doesn't break CLI creation
bun run test:cli
cd /tmp/blackjack-interview-test-candidate
bun install  # Should install all deps including new ones
```

### Code Style

We use Biome for formatting and linting:

```bash
# Auto-fix and format before committing
bun run precommit

# Or individually
bun run lint:fix
bun run format
```

---

## Troubleshooting

### Unit Tests Passing Unexpectedly

**Problem:** Unit tests should fail (game logic not implemented)

**Check:**
1. Did you accidentally implement game logic in `lib/game.ts`?
2. Are tests checking the right things?
3. Run `git diff lib/game.ts` to see changes

**Fix:** Revert game logic to stub implementations

### E2E Tests Failing

**Problem:** E2E tests should all pass (UI is implemented)

**Common causes:**
1. Missing example cards in `initializeGame()`
2. UI structure changed
3. Button text changed
4. Playwright not installed

**Fix:**
```bash
# Install/update Playwright
bun run playwright:install

# Run in headed mode to see what's happening
bun run test:e2e:headed

# Check initializeGame has example cards
# Should return hands with 2 cards each
```

### CLI Simulation Creates Invalid Repository

**Problem:** Test copy doesn't work correctly

**Debug:**
```bash
# Run simulation
bun run test:cli debug-test

# Check what was copied
ls -la /tmp/blackjack-interview-debug-test

# Check package.json
cat /tmp/blackjack-interview-debug-test/package.json

# Try to install and run
cd /tmp/blackjack-interview-debug-test
bun install
bun run typecheck
```

**Common issues:**
1. `bin` field still in package.json → Check CLI cleanup code
2. Missing files → Check rsync exclusions
3. Script errors → Check script path references

### TypeScript Errors in bin/cli.ts

**Problem:** CLI tool has type errors

**Common fixes:**
```bash
# Check for errors
bun run typecheck

# Look specifically at CLI
tsc --noEmit bin/cli.ts
```

Check for:
- Undefined array access → Add null checks
- Missing type assertions → Add `as` or `!` with comments
- Import errors → Verify paths

---

## Quick Reference

### File Structure

```
.
├── app/                    # Next.js app (UI implemented)
│   ├── game.tsx           # Main game component
│   ├── page.tsx           # Home page
│   └── globals.css        # Tailwind styles
├── lib/                    # Game logic (stubs - candidates implement)
│   ├── game.ts            # Game functions (STUBS)
│   ├── game.test.ts       # Unit tests (30 fail, 9 pass)
│   └── types.ts           # TypeScript types
├── e2e/                    # End-to-end tests
│   └── game.spec.ts       # UI tests (11 pass)
├── bin/                    # CLI tool (excluded from candidate copies)
│   └── cli.ts             # Interview setup CLI
├── scripts/                # Setup scripts (excluded from copies)
│   └── test-cli-simulation.sh  # CLI test script
├── docs/                   # Documentation
│   └── ...                # Various guides
├── bunfig.toml            # Bun test configuration
├── biome.json             # Linting/formatting config
├── playwright.config.ts   # E2E test configuration
└── package.json           # Dependencies and scripts
```

### Commands Cheat Sheet

```bash
# Development
bun dev                    # Start dev server
bun install                # Install dependencies

# Testing
bun test                   # Unit tests only
bun run test:e2e           # E2E tests only
bun run test:cli           # Test CLI simulation

# Quality
bun run quality            # All quality checks
bun run ci                 # Quality + E2E tests
bun run precommit          # Lint, format, typecheck

# CLI
bun run setup:interview --help     # CLI help
bun run test:cli [name]            # Test CLI locally
```

### Expected States

| Check | Template (Now) | After Candidate Implementation |
|-------|----------------|-------------------------------|
| TypeScript | ✅ PASS | ✅ PASS |
| Linting | ✅ PASS | ✅ PASS |
| Unit Tests | ❌ 30/39 FAIL | ✅ 39/39 PASS |
| Build | ⏭️ SKIP | ✅ PASS |
| E2E Tests | ✅ 11/11 PASS | ✅ 11/11 PASS |

---

## Questions?

- **About the CLI**: See `docs/CLI_TOOL_GUIDE.md`
- **About the interview**: See `docs/INTERVIEW_GUIDE.md`
- **For candidates**: See `README.md`
- **Quick start**: See `docs/QUICK_START.md`
