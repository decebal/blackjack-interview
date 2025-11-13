# CLI Tool Guide - `create-interview-copy`

Complete guide for the interview repository setup CLI tool.

## 🎯 Overview

The `create-interview-copy` CLI tool automates the process of creating individual interview repositories for candidates. It handles repository creation, file copying, team member addition, and submission workflow setup.

## 📦 Installation

The CLI is included in the interview template. No separate installation needed.

## 🚀 Basic Usage

### Create Interview Repository

```bash
# From the interview template directory
bunx create-interview-copy <candidate-name>
```

**Example:**
```bash
bunx create-interview-copy john-doe
```

**What happens:**
1. Creates a new private GitHub repository: `blackjack-interview-john-doe-2025-11-13`
2. Copies all interview files (excludes solutions and internal docs)
3. Automatically adds all team members from source repo as collaborators
4. Sets up `bun run submit` workflow
5. Pushes initial setup to GitHub
6. Provides candidate with ready-to-use repository

## 🎛️ Options

### Organization Repositories

Create repository under an organization:

```bash
bunx create-interview-copy jane-smith --org mycompany
```

**Result:** `mycompany/blackjack-interview-jane-smith-2025-11-13`

### Skip Adding Collaborators

Create repository without automatically adding team members:

```bash
bunx create-interview-copy bob-jones --no-collaborators
```

**Use case:** When you want to manually control access.

### Skip Submission Setup

Create repository without submission workflow:

```bash
bunx create-interview-copy alice-wong --no-submission
```

**Use case:** For internal testing or different submission process.

### Combined Options

```bash
bunx create-interview-copy test-candidate --org mycompany --no-collaborators --no-submission
```

### Help

```bash
bunx create-interview-copy --help
```

## 📋 Prerequisites

### Required

1. **GitHub CLI (`gh`)** installed and authenticated
   ```bash
   # Install (macOS)
   brew install gh

   # Install (Linux/WSL)
   curl -fsSL https://cli.github.com/packages/githubcli-archive-keyring.gpg | sudo dd of=/usr/share/keyrings/githubcli-archive-keyring.gpg
   echo "deb [arch=$(dpkg --print-architecture) signed-by=/usr/share/keyrings/githubcli-archive-keyring.gpg] https://cli.github.com/packages stable main" | sudo tee /etc/apt/sources.list.d/github-cli.list > /dev/null
   sudo apt update
   sudo apt install gh

   # Authenticate
   gh auth login
   ```

2. **Bun** runtime
   ```bash
   curl -fsSL https://bun.sh/install | bash
   ```

3. **Git** repository (must run from interview template directory)

4. **Permissions** to create repositories in target organization (if using `--org`)

### Verification

Check if prerequisites are met:

```bash
# Check GitHub CLI
gh --version
gh auth status

# Check Bun
bun --version

# Check Git
git remote get-url origin
```

## 🔧 How It Works

### Step-by-Step Process

1. **Validates Environment**
   - Checks for GitHub CLI
   - Verifies authentication
   - Detects source repository

2. **Creates Repository**
   - Generates unique name with timestamp
   - Creates private repository on GitHub
   - Supports personal or organization accounts

3. **Clones and Copies Files**
   - Clones new repository to `/tmp`
   - Copies interview files using `rsync`
   - Excludes:
     - `.git` directory
     - `node_modules`
     - Build artifacts (`.next`, `dist`, `build`)
     - Internal docs (`ENHANCEMENTS_SUMMARY.md`)
     - CLI itself (`bin/`, `scripts/`)
     - Lock files (`bun.lock`)

4. **Adds Candidate Instructions**
   - Appends submission instructions to README
   - Includes candidate name and date
   - Adds repository URL

5. **Commits and Pushes**
   - Creates initial commit
   - Pushes to main branch

6. **Adds Collaborators** (if not disabled)
   - Reads collaborators from source repository
   - Adds each with push permission
   - Skips if user doesn't exist or permission denied

7. **Sets Up Submission** (if not disabled)
   - Updates `package.json` with submit script
   - Configures PR template

8. **Outputs Instructions**
   - Repository URL
   - Clone command
   - Setup commands
   - Monitoring links

## 📝 Generated Repository Structure

The created repository includes:

```
blackjack-interview-<name>-<date>/
├── app/                          # Next.js app
├── lib/                          # Game logic (to implement)
├── e2e/                          # Playwright tests
├── README.md                     # + Candidate instructions
├── AI_PROMPTS_GUIDE.md          # Prompt examples
├── ADVANCED_CHALLENGES.md        # Advanced challenges
├── package.json                  # + submit script
└── ... (all other interview files)
```

**Excluded from candidate repos:**
- `bin/` - CLI tool source
- `scripts/` - Internal scripts
- `ENHANCEMENTS_SUMMARY.md` - Internal documentation
- `INTERVIEW_GUIDE.md` - Interviewer guide (optional exclusion)
- `bun.lock` - Let candidates generate their own

## 👥 Team Member Management

### Automatic Addition

The CLI automatically:
1. Fetches all collaborators from the source repository
2. Adds each to the new repository with `push` permission
3. Reports success/failure for each

**Permissions:**
- Collaborators get **push** access (can commit, but not admin)
- Allows candidates to work independently
- Team can review PRs and provide feedback

### Manual Management

If automatic addition fails or you use `--no-collaborators`:

```bash
# Add user manually
gh api repos/<org>/<repo>/collaborators/<username> -X PUT -f permission=push

# Add multiple users
gh api repos/<org>/<repo>/collaborators/user1 -X PUT -f permission=push
gh api repos/<org>/<repo>/collaborators/user2 -X PUT -f permission=push
```

## 📤 Submission Workflow

The CLI sets up `bun run submit` which:

1. **Validates Git State**
   - Checks for uncommitted changes
   - Ensures commits exist

2. **Runs Quality Checks**
   - TypeScript type checking
   - Biome linting
   - All unit tests
   - Production build

3. **Creates Pull Request**
   - Creates submission branch (if on main)
   - Pushes to GitHub
   - Opens PR with template
   - Includes submission checklist

4. **Notifies Team**
   - PR creation triggers GitHub notifications
   - Team members see new submission

## 🎨 Customization

### Modify Excluded Files

Edit `bin/cli.ts`:

```typescript
const excludePatterns = [
  ".git",
  "node_modules",
  // Add your patterns here
  "internal-docs",
  "solution-files",
];
```

### Customize Candidate Instructions

Edit the `candidateReadme` template in `bin/cli.ts`:

```typescript
const candidateReadme = `
## Custom Instructions

Your custom instructions here...
`;
```

### Change Repository Naming

Edit the naming convention in `bin/cli.ts`:

```typescript
// Current: blackjack-interview-<name>-<date>
const repoName = `blackjack-interview-${candidateName}-${timestamp}`;

// Custom: interview-<name>-blackjack
const repoName = `interview-${candidateName}-blackjack`;
```

## 🐛 Troubleshooting

### CLI Not Found

**Error:** `command not found: create-interview-copy`

**Solution:**
```bash
# Use bunx explicitly
bunx create-interview-copy john-doe

# Or install globally (not recommended)
bun install -g .
```

### GitHub Authentication Failed

**Error:** `Not authenticated with GitHub`

**Solution:**
```bash
gh auth login
# Follow prompts to authenticate
```

### Permission Denied Creating Repo

**Error:** `Failed to create repository`

**Solutions:**
1. Check organization permissions
2. Verify you have repo creation rights
3. Try personal account first: `bunx create-interview-copy test-user`

### Collaborator Addition Failed

**Error:** `Could not add <username>`

**Reasons:**
- User doesn't have GitHub account
- User account is private
- Permission issues

**Solution:** Add manually after creation

### Repository Already Exists

**Error:** Repository name already exists

**Solutions:**
1. Delete old repository: `gh repo delete <org>/<repo> --yes`
2. Use different candidate name
3. Wait until next day (name includes date)

## 🔒 Security Considerations

### Repository Privacy

- All created repositories are **private by default**
- Only invited collaborators can access
- Candidates cannot see other candidates' repos

### Access Control

- Collaborators get **push** permission only
- Admin permissions remain with repository owner
- Can revoke access after interview completion

### Sensitive Data

Excluded from candidate repositories:
- Internal documentation
- Solution files (if present)
- Interview scoring rubrics
- CLI source code
- Setup scripts

### Best Practices

1. **Review exclusions** before first use
2. **Verify privacy** settings after creation
3. **Revoke access** after interview process completes
4. **Archive repositories** after hiring decision
5. **Delete old repositories** after retention period

## 📊 Usage Examples

### Standard Interview

```bash
# Create repository
bunx create-interview-copy alex-chen

# Share with candidate
# Email: "Your repository is ready at https://github.com/myorg/blackjack-interview-alex-chen-2025-11-13"

# Monitor progress
# Visit: https://github.com/myorg/blackjack-interview-alex-chen-2025-11-13/commits/main
```

### Organization Interview

```bash
# Create under organization
bunx create-interview-copy maria-garcia --org techcorp

# Repository: techcorp/blackjack-interview-maria-garcia-2025-11-13
```

### Testing/Development

```bash
# Create without adding real team
bunx create-interview-copy test-run --no-collaborators

# Test the candidate experience
cd /tmp/blackjack-interview-test-run-*
bun install
bun test
bun dev
```

### Batch Creation

```bash
# Create multiple interviews
for candidate in alice bob charlie; do
  bunx create-interview-copy $candidate --org mycompany
  sleep 2  # Rate limiting
done
```

## 📚 Related Documentation

- **Quick Start:** [QUICK_START.md](./QUICK_START.md)
- **Interview Guide:** [INTERVIEW_GUIDE.md](./INTERVIEW_GUIDE.md)
- **Candidate README:** [README.md](./README.md)
- **Advanced Challenges:** [ADVANCED_CHALLENGES.md](./ADVANCED_CHALLENGES.md)

## 🧪 Testing the CLI Locally

### CLI Simulation Script

**Before creating actual GitHub repositories**, test what the CLI would create using the simulation script:

```bash
# Test with default name
bun run test:cli

# Test with custom candidate name
bun run test:cli john-doe

# Or run directly
./scripts/test-cli-simulation.sh john-doe
```

**What it does:**
1. Copies all files with same exclusions as real CLI
2. Modifies `package.json` (removes `bin`, `setup:interview`)
3. Adds candidate info to README
4. Creates in `/tmp/blackjack-interview-[name]/`

**Does NOT do:**
- ❌ Create GitHub repository
- ❌ Require GitHub authentication
- ❌ Add collaborators
- ❌ Push to remote

**Verify the simulation:**
```bash
# Go to test directory
cd /tmp/blackjack-interview-john-doe

# Install dependencies
bun install

# Run quality checks (should fail on unit tests - expected)
bun run quality

# Install Playwright
bun run playwright:install

# Run e2e tests (should pass 11/11)
bun run test:e2e
```

### Expected Results

**Quality check output:**
```
✅ TypeScript:  PASS (0 errors)
✅ Linting:     PASS (0 errors)
❌ Unit Tests:  FAIL (9 pass, 30 fail)
⏭️  Build:      SKIPPED (tests fail first)
```

**E2E tests output:**
```
✅ E2E Tests: 11 passed (11/11)
```

This confirms the created repository has the **same quality state** as the source template.

### Why Test Locally?

1. **No GitHub API limits** - Test as many times as you want
2. **Faster iteration** - No network delays
3. **Safe changes** - No accidental repository creation
4. **Verify exclusions** - Check what files are copied
5. **Test modifications** - Before changing the real CLI

### When to Use Real CLI vs Simulation

**Use simulation when:**
- Testing CLI code changes
- Verifying file exclusions
- Checking package.json cleanup
- Local development/debugging
- Testing before creating actual repos

**Use real CLI when:**
- Creating actual candidate repositories
- Testing GitHub integration
- Verifying collaborator addition
- End-to-end workflow testing

## 🤝 Contributing

To improve the CLI tool:

1. Edit `bin/cli.ts`
2. Test locally: `bun run test:cli test-candidate`
3. Verify test copy works:
   ```bash
   cd /tmp/blackjack-interview-test-candidate
   bun install && bun run quality && bun run test:e2e
   ```
4. **If changing exclusions**, update both:
   - `bin/cli.ts` (lines 167-181)
   - `scripts/test-cli-simulation.sh` (lines 49-60)
5. Test TypeScript: `bun run typecheck`
6. Update this documentation
7. Commit changes

**Testing checklist:**
- [ ] TypeScript compiles without errors
- [ ] CLI simulation creates valid repository
- [ ] Test copy installs dependencies
- [ ] Test copy passes e2e tests (11/11)
- [ ] Test copy fails unit tests (30/39) - expected
- [ ] Exclusion patterns match in CLI and simulation
- [ ] package.json cleanup works correctly

## ⚡ Performance Notes

- **Average setup time:** 30-60 seconds
- **Network dependent:** Repository creation and cloning
- **Parallel safe:** Can run multiple instances
- **Rate limits:** GitHub API limits apply

---

**Questions?** See [INTERVIEW_GUIDE.md](./INTERVIEW_GUIDE.md) or contact your team lead.
