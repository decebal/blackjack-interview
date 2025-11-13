# Quick Start Guide - Interview Setup

**For Interviewers**: This is a condensed reference for setting up and conducting interviews.

## 🚀 Setup New Interview (2 minutes)

```bash
# From template repository
bunx create-interview-copy john-doe

# Or for your organization
bunx create-interview-copy jane-smith --org mycompany
```

**Done!** Repository created, team added, candidate invited.

## 📧 Share With Candidate

Send this information:

```
Repository: https://github.com/<org>/blackjack-interview-<name>-<date>
Deadline: [Set deadline]

Setup Instructions:
1. Clone: gh repo clone <org>/blackjack-interview-<name>-<date>
2. Install: bun install && bun run playwright:install
3. Start: bun dev
4. Read: README.md for instructions

When finished: bun run submit

Good luck! 🎰
```

## 🎯 Interview Format

### Junior/Mid-Level (60 min)
- **Goal**: Complete game implementation
- **Focus**: AI tool usage, TDD, basic TypeScript
- **Success**: 90%+ tests passing, working UI

### Senior (90 min)
- **Goal**: Complete game + identify code quality issues
- **Focus**: All of the above + TypeScript best practices, architecture
- **Success**: All tests pass + fix 2+ quality issues

## ✅ Reviewing Submissions

```bash
# Quick validation
gh repo clone <org>/<candidate-repo>
cd <candidate-repo>
bun run ci  # Runs all checks + e2e

# Manual testing
bun dev
```

**Check PR for:**
- Quality checks passed (automated)
- Code quality and structure
- Test coverage
- AI tool usage patterns
- Time to completion

## 📊 Scoring Quick Reference

**Core Challenge (100 points):**
- AI Tool Proficiency: 25
- Test-Driven Development: 20
- Code Quality: 20
- Problem-Solving: 20
- Speed & Efficiency: 15

**Advanced (Bonus 45 points):**
- TypeScript Best Practices: 10
- Modern JavaScript: 10
- Architecture & Performance: 10
- Next.js Server Actions: 15

## 🎓 Pass/Fail Criteria

**Minimum Pass**: 70+ points
- 70%+ tests passing
- Working game
- Shows AI tool usage

**Strong Pass**: 85+ points
- All tests passing
- Clean code
- Good AI tool usage

**Exceptional**: 95+ points
- Perfect implementation
- Identifies quality issues
- Excellent AI collaboration

## 🔍 Key Questions to Ask

**Everyone:**
1. Walk me through your approach
2. How did you use AI tools?
3. What was most challenging?

**Senior Candidates:**
4. Did you notice any code quality issues?
5. How would you improve the type safety?
6. What data structures would you use instead?

## 📚 Documentation

- **README.md** - Candidate instructions
- **INTERVIEW_GUIDE.md** - Full interviewer guide
- **ADVANCED_CHALLENGES.md** - Details on quality gaps
- **AI_PROMPTS_GUIDE.md** - Example prompts for candidates

## ⚙️ Commands Reference

### Setup
```bash
bunx create-interview-copy <name>          # Create interview repo
bunx create-interview-copy --help          # Show all options
```

### Candidate Commands
```bash
bun install                                 # Install dependencies
bun dev                                     # Start dev server
bun test                                    # Run unit tests
bun test --watch                            # TDD mode
bun run quality                             # All quality checks
bun run submit                              # Submit solution
```

### Interviewer Commands
```bash
bun run ci                                  # Full validation
bun run test:e2e                            # E2E tests only
bun run typecheck                           # Types only
```

## 🐛 Troubleshooting

**CLI not found:**
```bash
gh auth login  # Authenticate GitHub CLI
```

**Tests failing in candidate repo:**
- Expected initially - that's the challenge!

**E2E tests failing:**
- Requires game logic to be implemented first

**TypeScript errors:**
- Some intentional gaps for advanced candidates

## 📞 Support

For questions or issues:
1. Check INTERVIEW_GUIDE.md
2. See ADVANCED_CHALLENGES.md for quality gap details
3. Review ENHANCEMENTS_SUMMARY.md (internal)

---

**Total time to setup and start interview: ~5 minutes** ⚡
