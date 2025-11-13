#!/usr/bin/env bun

/**
 * Submission Script
 *
 * This script helps candidates submit their interview solution:
 * 1. Runs quality checks
 * 2. Creates a pull request
 * 3. Notifies the team
 */

import { execSync } from "node:child_process";

const COLORS = {
	reset: "\x1b[0m",
	bright: "\x1b[1m",
	green: "\x1b[32m",
	blue: "\x1b[34m",
	yellow: "\x1b[33m",
	red: "\x1b[31m",
	cyan: "\x1b[36m",
};

function log(message: string, color = COLORS.reset) {
	console.log(`${color}${message}${COLORS.reset}`);
}

function execCommand(command: string, silent = false): string {
	try {
		const output = execSync(command, {
			encoding: "utf-8",
			stdio: silent ? "pipe" : "inherit",
		});
		return output?.trim() || "";
	} catch (error) {
		if (!silent) throw error;
		return "";
	}
}

function checkGitStatus(): { hasChanges: boolean; uncommitted: boolean } {
	const status = execCommand("git status --porcelain", true);
	const uncommitted = status.length > 0;

	const commits = execCommand("git log origin/main..HEAD --oneline", true);
	const hasChanges = commits.length > 0 || uncommitted;

	return { hasChanges, uncommitted };
}

async function runQualityChecks(): Promise<boolean> {
	log("\n🔍 Running quality checks...\n", COLORS.bright);

	try {
		log("1️⃣ Type checking...", COLORS.blue);
		execCommand("bun run typecheck");
		log("   ✅ Types are valid\n", COLORS.green);

		log("2️⃣ Linting code...", COLORS.blue);
		execCommand("bun run lint");
		log("   ✅ No lint errors\n", COLORS.green);

		log("3️⃣ Running unit tests...", COLORS.blue);
		execCommand("bun test");
		log("   ✅ All tests pass\n", COLORS.green);

		log("4️⃣ Building project...", COLORS.blue);
		execCommand("bun run build");
		log("   ✅ Build successful\n", COLORS.green);

		return true;
	} catch (error) {
		log("\n❌ Quality checks failed!", COLORS.red);
		log("\nPlease fix the errors above before submitting.", COLORS.yellow);
		return false;
	}
}

async function createSubmissionPR(): Promise<void> {
	log("\n📤 Creating submission pull request...\n", COLORS.bright);

	// Check if gh CLI is installed
	try {
		execCommand("gh --version", true);
	} catch {
		log("❌ GitHub CLI (gh) not found", COLORS.red);
		log("\nPlease install it from: https://cli.github.com/", COLORS.yellow);
		process.exit(1);
	}

	// Get current branch
	const currentBranch = execCommand("git branch --show-current", true);

	// If on main, create a submission branch
	let submissionBranch = currentBranch;
	if (currentBranch === "main" || currentBranch === "master") {
		const timestamp = new Date().toISOString().replace(/[:.]/g, "-");
		submissionBranch = `submission-${timestamp}`;

		log(`Creating submission branch: ${submissionBranch}`, COLORS.cyan);
		execCommand(`git checkout -b ${submissionBranch}`);
		execCommand(`git push -u origin ${submissionBranch}`);
	} else {
		// Push current branch
		log(`Pushing branch: ${submissionBranch}`, COLORS.cyan);
		execCommand(`git push origin ${submissionBranch}`);
	}

	// Create PR
	const prBody = `## 🎯 Interview Submission

This pull request contains my solution to the Blackjack interview challenge.

### ✅ Checklist

- [x] All unit tests passing
- [x] TypeScript compiles without errors
- [x] Code passes linting
- [x] Project builds successfully
- [x] Game is fully playable

### 📊 Implementation Summary

<!-- Please describe your approach and any interesting decisions you made -->

### 🤖 AI Tool Usage

<!-- Please describe how you used AI tools during this challenge -->

### ⏱️ Time Taken

<!-- Approximately how long did this take? -->

### 💡 Additional Notes

<!-- Any other notes for the reviewers -->

---

Generated with \`bun run submit\`
`;

	try {
		const prUrl = execCommand(
			`gh pr create --title "Interview Submission" --body '${prBody}' --base main`,
			true,
		);

		log("\n✅ Pull request created successfully!", COLORS.green);
		log(`\n🔗 ${prUrl}`, COLORS.blue);
		log("\n📧 The team has been notified of your submission.", COLORS.cyan);
		log("\nThank you for completing the challenge! 🎉\n", COLORS.bright);
	} catch (error) {
		log("\n❌ Failed to create pull request", COLORS.red);
		log("\nYou can create it manually at GitHub.com", COLORS.yellow);
		throw error;
	}
}

async function main() {
	log(
		"\n🎰 Blackjack Interview - Submission Tool\n",
		COLORS.bright + COLORS.cyan,
	);

	// Check git status
	const { hasChanges, uncommitted } = checkGitStatus();

	if (!hasChanges) {
		log("⚠️  No changes detected", COLORS.yellow);
		log("\nMake sure you have committed your work!", COLORS.yellow);
		process.exit(1);
	}

	if (uncommitted) {
		log("⚠️  You have uncommitted changes", COLORS.yellow);
		log("\nPlease commit your changes first:", COLORS.yellow);
		log("  git add .", COLORS.cyan);
		log('  git commit -m "Your commit message"', COLORS.cyan);
		log("  bun run submit\n", COLORS.cyan);
		process.exit(1);
	}

	// Run quality checks
	const qualityPassed = await runQualityChecks();

	if (!qualityPassed) {
		log("\n❌ Submission blocked by quality checks", COLORS.red);
		log("\nFix the errors and try again: bun run submit\n", COLORS.yellow);
		process.exit(1);
	}

	// Create PR
	try {
		await createSubmissionPR();
	} catch (error) {
		log("\n❌ Submission failed", COLORS.red);
		console.error(error);
		process.exit(1);
	}
}

main();
