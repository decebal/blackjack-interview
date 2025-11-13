#!/bin/bash
#
# CLI Simulation Test
#
# This script simulates what the create-interview-copy CLI tool does
# without requiring GitHub authentication. Use it to verify that the
# created repository has the same quality state as the source.
#
# Usage:
#   ./scripts/test-cli-simulation.sh [candidate-name]
#
# Example:
#   ./scripts/test-cli-simulation.sh john-doe
#

set -e

CANDIDATE_NAME="${1:-test-candidate}"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_DIR="$(cd "$SCRIPT_DIR/.." && pwd)"
TEST_DIR="/tmp/blackjack-interview-${CANDIDATE_NAME}"

# Colors
RED='\033[0;31m'
GREEN='\033[0;32m'
BLUE='\033[0;34m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

echo -e "${BLUE}🧪 CLI Simulation Test${NC}"
echo ""
echo "  Candidate: $CANDIDATE_NAME"
echo "  Source:    $REPO_DIR"
echo "  Target:    $TEST_DIR"
echo ""

# Clean up
if [ -d "$TEST_DIR" ]; then
  echo -e "${YELLOW}⚠️  Removing existing test directory...${NC}"
  rm -rf "$TEST_DIR"
fi
mkdir -p "$TEST_DIR"

# Copy files (same exclusions as CLI tool - see bin/cli.ts:167-181)
echo -e "${BLUE}📋 Copying files...${NC}"
cd "$REPO_DIR"
rsync -a \
  --exclude=.git \
  --exclude=node_modules \
  --exclude=.next \
  --exclude=.turbo \
  --exclude=dist \
  --exclude=build \
  --exclude=bun.lock \
  --exclude=test-results \
  --exclude=playwright-report \
  --exclude=ENHANCEMENTS_SUMMARY.md \
  --exclude=SOLUTION.md \
  --exclude=bin \
  --exclude=scripts \
  ./ "$TEST_DIR/"

# Modify package.json (simulating what CLI does - see bin/cli.ts:298-331)
echo -e "${BLUE}🔧 Cleaning up package.json...${NC}"
cd "$TEST_DIR"

# Use bun to modify package.json
bun -e "
const fs = require('fs');
const pkg = JSON.parse(fs.readFileSync('package.json', 'utf-8'));

// Remove bin field since we don't copy the bin directory
delete pkg.bin;

// Remove scripts that depend on excluded directories
if (pkg.scripts) {
  delete pkg.scripts['setup:interview'];
  pkg.scripts.submit = 'echo \"TODO: Implement submission script\" && exit 1';
}

fs.writeFileSync('package.json', JSON.stringify(pkg, null, 2) + '\n', 'utf-8');
"

# Add candidate info to README (simulating CLI - see bin/cli.ts:193-239)
TIMESTAMP=$(date +%Y-%m-%d)
cat >> README.md << EOF

---

## 👤 Candidate Information

**Candidate**: $CANDIDATE_NAME
**Date**: $TIMESTAMP

## 📤 Submission Instructions

When you've completed the challenge:

1. **Commit your changes**:
   \`\`\`bash
   git add .
   git commit -m "Complete blackjack interview challenge"
   \`\`\`

2. **Run quality checks**:
   \`\`\`bash
   # Run all quality checks
   bun run quality

   # If all tests pass, including e2e
   bun run ci
   \`\`\`

Good luck! 🎰
EOF

echo -e "${GREEN}✅ Simulation complete!${NC}"
echo ""
echo -e "${BLUE}📂 Test directory created at: $TEST_DIR${NC}"
echo ""
echo "To verify the quality of the created repository:"
echo ""
echo -e "  ${YELLOW}cd $TEST_DIR${NC}"
echo -e "  ${YELLOW}bun install${NC}"
echo -e "  ${YELLOW}bun run quality${NC} ${GREEN}# Should fail on tests (expected)${NC}"
echo -e "  ${YELLOW}bun run playwright:install${NC}"
echo -e "  ${YELLOW}bun run test:e2e${NC} ${GREEN}# Should pass (11/11)${NC}"
echo ""
echo -e "${BLUE}📊 Expected Results:${NC}"
echo -e "  TypeScript:  ${GREEN}✓ PASS${NC}"
echo -e "  Linting:     ${GREEN}✓ PASS${NC}"
echo -e "  Unit Tests:  ${RED}✗ FAIL${NC} (expected - candidates implement)"
echo -e "  E2E Tests:   ${GREEN}✓ PASS${NC} (11/11)"
echo ""
