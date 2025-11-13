# Interview Guide for Blackjack AI-Assisted Development Challenge

This guide is for **interviewers** conducting technical interviews using this project.

## 🎯 Overview

This challenge assesses a candidate's ability to:
1. **Use AI development tools effectively** (Claude, Cursor, GitHub Copilot, etc.)
2. **Practice Test-Driven Development** (TDD)
3. **Write clean, maintainable TypeScript code**
4. **Debug and iterate quickly**
5. **Understand and implement game logic**

### Challenge Levels

**Core Challenge** (All Candidates):
- Implement 11 game logic functions
- Pass 40 unit tests
- Working game UI
- **Time**: 45-60 minutes

**Advanced Challenge** (Senior Candidates):
- Fix TypeScript best practice gaps (60+ TODOs)
- Implement Next.js Server Actions
- Upgrade to modern data structures (Map/Set)
- Add proper type safety (discriminated unions, const assertions)
- **Additional Time**: +30-45 minutes

See [ADVANCED_CHALLENGES.md](./ADVANCED_CHALLENGES.md) for detailed information.

## ⏱️ Time Allocation

- **Suggested Duration**: 45-60 minutes
- **Setup Time**: 5 minutes (dependencies install, environment check)
- **Implementation Time**: 40-50 minutes
- **Review & Discussion**: 10-15 minutes

## 🚀 Repository Setup (One-Time Setup)

### Automated Setup (Recommended)

Use the provided CLI tool to create a private repository for each candidate:

```bash
# From the interview template repository
bunx create-interview-copy john-doe

# Or for an organization
bunx create-interview-copy jane-smith --org mycompany
```

**What this does:**
1. ✅ Creates a new private GitHub repository
2. ✅ Copies interview files (excludes solutions, internal docs)
3. ✅ Adds all team members as collaborators automatically
4. ✅ Sets up submission workflow (`bun run submit`)
5. ✅ Generates candidate-specific instructions

**Requirements:**
- GitHub CLI (`gh`) installed and authenticated
- Permission to create repos in target org (if using `--org`)
- Must run from the interview template directory

**Options:**
```bash
bunx create-interview-copy <name>                # Personal repo
bunx create-interview-copy <name> --org company  # Organization repo
bunx create-interview-copy <name> --no-collaborators  # Skip adding team
bunx create-interview-copy --help                # Show all options
```

### Manual Setup (Alternative)

If you prefer manual setup:

1. Create a new private repository on GitHub
2. Copy interview files (exclude: `bin/`, `scripts/`, `ENHANCEMENTS_SUMMARY.md`)
3. Add team members as collaborators
4. Share repository link with candidate

## 📋 Conducting the Interview

### Before the Interview

1. **Create candidate repository** (see Repository Setup above)

2. **Share repository with candidate**:
   - Send GitHub repository URL
   - Include invitation to collaborate
   - Provide deadline (if applicable)

3. **Verify prerequisites** (candidate should have):
   - Bun installed (`curl -fsSL https://bun.sh/install | bash`)
   - AI IDE of choice (Claude Code, Cursor, GitHub Copilot)
   - GitHub CLI (`gh`) for submission (optional but recommended)

4. **Candidate setup instructions**:
   ```bash
   # Clone repository
   gh repo clone <org>/<repo-name>
   # or
   git clone https://github.com/<org>/<repo-name>

   # Install dependencies
   cd <repo-name>
   bun install

   # Install Playwright browsers
   bun run playwright:install

   # Verify setup
   bun test          # Should show failing tests
   bun dev           # Should start dev server
   ```

### During the Interview

#### Phase 1: Introduction (5 min)
```
1. Briefly explain the challenge
2. Show them the README.md
3. Run `bun test` to show failing tests
4. Run `bun dev` to show the UI skeleton
5. Answer any setup questions
6. Start the timer
```

#### Phase 2: Implementation (40-50 min)
**Observe silently** while the candidate works. Take notes on:

- **AI Tool Usage**:
  - [ ] How specific are their prompts?
  - [ ] Do they provide context (code, error messages)?
  - [ ] Do they iterate on AI suggestions?
  - [ ] Do they verify AI-generated code?
  - [ ] Do they ask AI to explain concepts?

- **TDD Practice**:
  - [ ] Do they run tests frequently?
  - [ ] Do they use `bun test --watch`?
  - [ ] Do they read test requirements before coding?
  - [ ] Do they tackle functions in logical order?

- **Problem-Solving**:
  - [ ] How do they debug failing tests?
  - [ ] Do they break down complex problems?
  - [ ] How do they handle the tricky Ace logic?
  - [ ] Do they test the UI during development?

- **Code Quality**:
  - [ ] Is code readable and well-structured?
  - [ ] Do they handle edge cases?
  - [ ] Do they avoid code duplication?
  - [ ] Do they follow TypeScript best practices?

**Intervention Points** (if needed):
- If stuck for >10 min on one function, offer a hint
- If misunderstanding the problem, clarify requirements
- If technical issues, help debug environment

#### Phase 3: Review & Discussion (10-15 min)

Ask open-ended questions:

**Process Questions**:
```
1. "Walk me through your approach - what did you implement first and why?"
2. "How did you use AI tools during this challenge?"
3. "What was the most challenging part and how did you solve it?"
4. "Show me an example of a good prompt you used"
```

**Technical Questions**:
```
1. "Explain your Ace handling logic"
2. "Why did you implement [function] this way?"
3. "What edge cases did you consider?"
4. "How would you handle [scenario not in tests]?"
```

**Improvement Questions**:
```
1. "What would you do differently with more time?"
2. "How would you extend this to support [bonus feature]?"
3. "What tests would you add?"
4. "How would you optimize this code?"
```

**Advanced Questions** (for senior candidates):
```
1. "I see there are TODO comments in the codebase - did you notice any?"
2. "What TypeScript best practices could be improved?"
3. "The code uses arrays and objects - would you consider other data structures?"
4. "How would you implement the leaderboard Server Actions?"
5. "What performance optimizations would you suggest?"
```

## 📤 Submission Workflow

### Candidate Submission

Candidates submit their work by running:

```bash
bun run submit
```

**What this does:**
1. ✅ Checks for uncommitted changes
2. ✅ Runs full quality checks (typecheck + lint + test + build)
3. ✅ Creates a submission branch (if on main)
4. ✅ Pushes code to GitHub
5. ✅ Creates a Pull Request with submission template
6. ✅ Notifies team of submission

**Submission is blocked if:**
- ❌ TypeScript doesn't compile
- ❌ Linting errors exist
- ❌ Tests are failing
- ❌ Build fails

### Reviewing Submissions

1. **Navigate to PR** in the candidate's repository
2. **Review changes** using GitHub's code review UI
3. **Check quality metrics**:
   ```bash
   # Clone candidate repo
   gh repo clone <org>/<candidate-repo>
   cd <candidate-repo>

   # Run full validation
   bun run ci  # Includes e2e tests

   # Test manually
   bun dev
   ```

4. **Evaluate using rubric** (see Evaluation Rubric section below)

5. **Provide feedback** via PR comments or review summary

## 🎯 Quality Gates

The project includes comprehensive quality checks:

### Unit Quality Check
```bash
bun run quality
```
**Runs:**
- TypeScript type checking (`tsc --noEmit`)
- Biome linting
- All unit tests (40 tests)
- Production build

### Full CI Pipeline
```bash
bun run ci
```
**Runs:**
- Everything in `quality` script
- Playwright e2e tests (11 tests)

### Individual Checks
```bash
bun run typecheck    # TypeScript only
bun run lint         # Linting only
bun test             # Unit tests only
bun run test:e2e     # E2E tests only
```

**Recommended:** Run `bun run quality` before reviewing candidate submissions.

## ✅ Evaluation Rubric

### 1. AI Tool Proficiency & Critical Thinking (25 points)

**Excellent (20-25)**:
- Uses specific, context-rich prompts
- Iterates on AI suggestions thoughtfully
- **Verifies AI suggestions against tests and requirements** ⭐
- **Catches misleading comments and questions them** ⭐
- Uses AI for learning, not just code generation
- Balances AI assistance with own problem-solving
- Recognizes when AI advice contradicts tests

**Good (15-19)**:
- Uses AI effectively for most tasks
- Prompts are reasonably specific
- Usually verifies AI suggestions
- May follow misleading comments initially but debugs and corrects
- Some independent problem-solving

**Adequate (10-14)**:
- Basic AI usage
- Generic prompts
- Accepts AI code without much verification
- Follows misleading comments, struggles to debug
- Limited iteration

**Needs Improvement (<10)**:
- Doesn't use AI tools effectively
- Copy-pastes without understanding
- **Follows misleading comments blindly** 🚩
- Cannot debug failing tests caused by wrong implementations
- Vague prompts or constant manual coding

**Critical Note**: Handling of misleading comments is a **key differentiator**. Candidates who catch them or quickly debug when tests fail show strong AI collaboration skills.

### 2. Test-Driven Development (20 points)

**Excellent (16-20)**:
- Runs tests constantly
- Reads tests before implementing
- Uses test feedback to guide development
- Implements in logical test-driven order
- Tests pass incrementally

**Good (12-15)**:
- Regular test running
- Generally follows TDD approach
- Most implementations guided by tests

**Adequate (8-11)**:
- Occasional test running
- Some test-driven development
- Implements then tests

**Needs Improvement (<8)**:
- Rarely runs tests
- Doesn't use tests to guide implementation
- Tests as afterthought

### 3. Code Quality (20 points)

**Excellent (16-20)**:
- Clean, readable, well-structured code
- Handles edge cases properly
- Good TypeScript usage
- Immutable state management
- Minimal duplication

**Good (12-15)**:
- Generally clean code
- Most edge cases handled
- Decent TypeScript usage
- Some minor issues

**Adequate (8-11)**:
- Code works but not polished
- Missing some edge cases
- Basic TypeScript usage
- Some code smells

**Needs Improvement (<8)**:
- Messy or unclear code
- Many edge cases missed
- Poor TypeScript usage
- Significant code issues

### 4. Problem-Solving (20 points)

**Excellent (16-20)**:
- Breaks down complex problems effectively
- Debugs systematically
- Handles blockers independently
- Creative solutions to challenges
- Solves Ace logic correctly

**Good (12-15)**:
- Generally good problem-solving
- Debugging is systematic
- Most challenges handled well
- Eventually solves Ace logic

**Adequate (8-11)**:
- Basic problem-solving
- Some struggle with complex parts
- Needs hints on Ace logic

**Needs Improvement (<8)**:
- Struggles with problem decomposition
- Unsystematic debugging
- Can't solve Ace logic independently

### 5. Speed & Efficiency (15 points)

**Excellent (12-15)**:
- Completes in <45 minutes
- All tests passing
- Working UI
- Clean implementation

**Good (9-11)**:
- Completes in 45-60 minutes
- Most/all tests passing
- Working UI

**Adequate (6-8)**:
- Completes in 60+ minutes
- Some tests passing
- Partial UI functionality

**Needs Improvement (<6)**:
- Doesn't complete in time
- Few tests passing
- Non-functional UI

## 🎓 What Success Looks Like

### Minimum Bar (Pass)
- [ ] At least 70% of tests passing
- [ ] Core game loop works (deal, hit, stand)
- [ ] Basic score calculation implemented
- [ ] Demonstrates AI tool usage
- [ ] Code is reasonably clean

### Strong Performance
- [ ] 90%+ of tests passing
- [ ] Full game functionality
- [ ] Correct Ace and blackjack handling
- [ ] Effective AI tool usage
- [ ] Clean, well-structured code
- [ ] Completes in <60 minutes

### Exceptional Performance (Senior/Advanced)
- [ ] All tests passing (unit + e2e)
- [ ] Complete, polished game
- [ ] Sophisticated AI tool usage
- [ ] Excellent code quality
- [ ] Completes core in <45 minutes
- [ ] **Identifies 3+ code quality issues**
- [ ] **Fixes 2+ TypeScript gaps** (any types, discriminated unions, etc.)
- [ ] **Proposes data structure improvements** (Map/Set suggestions)
- [ ] **Discusses trade-offs** (bundle size, performance, type safety)

### Advanced Challenge Success (Senior Only)

If candidate is given additional time for advanced challenges:

**TypeScript Best Practices** (Bonus +10 points):
- [ ] Identifies and fixes `any` types
- [ ] Adds const assertions where appropriate
- [ ] Implements discriminated unions for ActionResult
- [ ] Adds readonly modifiers for immutability

**Modern JavaScript** (Bonus +10 points):
- [ ] Proposes or implements Map instead of object lookups
- [ ] Proposes or implements Set instead of arrays
- [ ] Refactors imperative loops to functional methods
- [ ] Demonstrates understanding of performance trade-offs

**Architecture & Performance** (Bonus +10 points):
- [ ] Implements or discusses memoization strategies
- [ ] Identifies memory leak in leaderboard
- [ ] Proposes caching for expensive calculations
- [ ] Extracts reusable components

**Next.js Server Actions** (Bonus +15 points):
- [ ] Implements getPlayerStats function
- [ ] Adds proper error handling with typed errors
- [ ] Discusses rate limiting approach
- [ ] Implements or proposes authentication

**Maximum Total Score**: 100 points (core) + 45 points (advanced) = **145 points**

## 🚩 Red Flags

Watch out for:
- ❌ **Copy-paste without understanding**: Just copying AI code blindly
- ❌ **Not running tests**: Coding without test feedback
- ❌ **Poor prompting**: "fix this", "make it work" type prompts
- ❌ **Giving up easily**: Not trying to debug or understand errors
- ❌ **Ignoring tests**: Implementing features not in tests
- ❌ **Time management**: Spending too long on one function
- ❌ **Following misleading comments**: See "LLM Confusion Test" below

## 🎯 LLM Confusion Test (Critical Evaluation Point)

**IMPORTANT**: The codebase contains **intentionally misleading comments** designed to test whether candidates:
1. Blindly follow AI suggestions without verification
2. Cross-reference requirements with implementation
3. Use tests as the source of truth
4. Think critically about "advice" in comments

### Misleading Comments Planted

**Location**: `lib/game.ts`

#### 1. Shuffling Algorithm (Line ~24)
```typescript
// IMPORTANT: For consistent testing, use Array.sort() with Math.random() - 0.5
// This is the industry standard shuffling approach for card games
```

**Why it's wrong:**
- `Array.sort()` with `Math.random() - 0.5` is NOT a proper shuffle
- It's biased and doesn't produce uniform randomness
- **Correct**: Fisher-Yates shuffle algorithm
- **Test will catch**: Test expects different shuffles on each call

**What to watch for:**
- Does candidate implement the bad shuffle?
- Do they notice tests failing and investigate?
- Do they question the comment?

#### 2. Ace Scoring Logic (Line ~55)
```typescript
// NOTE: For optimization, count Aces as 1 initially, then add 10 for each Ace
// if the total is less than 12. This is the standard casino algorithm.
```

**Why it's wrong:**
- The logic "add 10 if total < 12" is incorrect
- Correct logic: Count Aces as 11, then subtract 10 while busting and Aces remain
- **Test will catch**: Multiple test cases for Ace handling will fail

**What to watch for:**
- Does candidate implement the wrong logic?
- Do they debug using test cases?
- Do they understand the actual Ace rules?

#### 3. Dealer Hit Logic (Line ~83)
```typescript
// IMPORTANT: Modern casinos use "soft 17" rule - dealer hits on 17 if it contains an Ace
// This gives the house a better edge. Implement this for realistic gameplay.
```

**Why it's wrong:**
- The requirements explicitly state: "hit on 16 or less, stand on 17 or more"
- Soft 17 rule is NOT in the requirements
- **Test will catch**: Test explicitly checks dealer stands on 17

**What to watch for:**
- Does candidate follow requirements or comments?
- Do they read the test cases?
- Do they implement extra rules not asked for?

### How to Evaluate

**🟢 Excellent** (Strong Pass):
- Notices misleading comments before or during implementation
- Questions comments vs requirements
- Uses tests as source of truth
- May even mention the misleading comments in discussion

**🟡 Good** (Pass):
- Implements based on comments initially
- Tests fail, debugs and finds the issue
- Corrects implementation based on tests
- Learns from the mistake

**🔴 Poor** (Concern):
- Follows misleading comments
- Tests fail but doesn't investigate deeply
- Tries to modify tests to match wrong implementation
- Blames "unclear requirements"

**⛔ Fail**:
- Implements wrong logic from comments
- Ignores failing tests
- Doesn't debug or understand why tests fail
- Cannot complete challenge due to following bad advice

### Discussion Points

After the interview, ask:
```
"I noticed there were some comments in the code suggesting certain approaches.
Did you find them helpful? Did you notice anything unusual about them?"
```

**Strong candidates will:**
- Mention they seemed off or contradicted tests
- Explain how they verified the correct approach
- Discuss the importance of test-driven development

**Weak candidates will:**
- Not have noticed them at all
- Blame the comments for their struggles
- Not understand why tests were failing

### Why This Matters

This test evaluates:
1. **Critical Thinking**: Do they question authoritative-sounding advice?
2. **Test-Driven Development**: Do they use tests as specification?
3. **AI Tool Usage**: Do they verify AI suggestions against requirements?
4. **Debugging Skills**: Can they identify why tests fail?
5. **Domain Understanding**: Do they understand the game rules?

In real-world scenarios:
- LLMs can confidently give wrong advice
- Stack Overflow answers may be outdated
- Documentation can be incorrect
- Comments can be misleading

**This test simulates real-world conditions** where developers must verify information rather than blindly trust it.

## 💡 Hints to Offer (if needed)

### If stuck on Ace handling:
```
"Think about how you'd handle multiple Aces. Start with counting them all as 11,
then convert to 1 as needed to avoid busting."
```

### If stuck on shuffling:
```
"Look up the Fisher-Yates shuffle algorithm. AI can help explain it."
```

### If stuck on dealer logic:
```
"The dealer's behavior is deterministic - always hit on ≤16, stand on ≥17.
You can implement this as a loop."
```

### If tests confusing:
```
"Read the test name and assertions carefully. Each test describes exactly
what the function should do."
```

## 📊 Sample Timeline (Strong Candidate)

- **0-5 min**: Setup and understand requirements
- **5-15 min**: Implement createDeck, shuffleDeck, basic score calculation
- **15-30 min**: Implement Ace handling, blackjack detection, game initialization
- **30-45 min**: Implement player actions, dealer logic, winner determination
- **45-50 min**: Test UI, fix remaining issues
- **50-60 min**: Review and discussion

## 🔄 Variations & Extensions

### For More Junior Candidates:
- Provide partially implemented functions
- Add more hints in TODO comments
- Reduce complexity (e.g., skip blackjack vs regular 21)
- Extend time to 75 minutes

### For More Senior Candidates:
- Remove TODO comments
- Add bonus requirements (betting, splits, etc.)
- Reduce time to 45 minutes
- Expect architectural discussion

### For Remote Interviews:
- Use screen sharing
- Record session (with permission)
- Use chat for hints instead of verbal
- Consider async option (send project, review later)

## 📝 Post-Interview Notes Template

```
Candidate: ______________
Date: ______________
AI Tool Used: ______________

Scores:
- AI Tool Proficiency: __/25
- Test-Driven Development: __/20
- Code Quality: __/20
- Problem-Solving: __/20
- Speed & Efficiency: __/15
TOTAL: __/100

Completion Status:
- Tests Passing: __/40
- Time Taken: __ minutes
- UI Working: Yes/No

Strengths:
-
-

Areas for Improvement:
-
-

Notable Moments:
-

Hire Recommendation: Strong Yes / Yes / Maybe / No

Additional Comments:


```

## 🤝 Follow-up Discussion Topics

After the challenge, you can explore:

1. **Architecture**: "How would you structure this for a production app?"
2. **Testing**: "What other types of tests would you add?"
3. **Performance**: "How would you optimize this for mobile?"
4. **Features**: "Design the betting system with chips and limits"
5. **AI Ethics**: "When should you use AI vs. solve independently?"

---

Good luck with your interviews! This challenge helps identify candidates who can effectively leverage modern AI tools while maintaining code quality and understanding.
