#!/usr/bin/env bun

/**
 * Blackjack Interview - Repository Setup CLI
 *
 * This CLI tool helps interviewers:
 * 1. Create a new private repository for a candidate
 * 2. Copy the interview template to the new repo
 * 3. Add team members as collaborators
 * 4. Set up submission workflow
 *
 * Usage:
 *   bunx create-interview-copy <candidate-name> [options]
 *
 * Examples:
 *   bunx create-interview-copy john-doe
 *   bunx create-interview-copy jane-smith --org mycompany
 */

import { execSync } from "node:child_process";
import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { parseArgs } from "node:util";

interface Args {
	candidateName: string;
	org?: string;
	addCollaborators?: boolean;
	setupSubmission?: boolean;
}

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

function checkGitHubCLI(): boolean {
	try {
		execCommand("gh --version", true);
		return true;
	} catch {
		return false;
	}
}

function checkGitHubAuth(): boolean {
	try {
		const status = execCommand("gh auth status", true);
		return status.includes("Logged in");
	} catch {
		return false;
	}
}

function getSourceRepoInfo(): { owner: string; repo: string } | null {
	try {
		const remote = execCommand("git remote get-url origin", true);
		const match = remote.match(/github\.com[:/](.+)\/(.+?)(?:\.git)?$/);
		if (match?.[1] && match[2]) {
			return { owner: match[1], repo: match[2] };
		}
	} catch {
		// Not in a git repo
	}
	return null;
}

function getSourceRepoCollaborators(owner: string, repo: string): string[] {
	try {
		const output = execCommand(
			`gh api repos/${owner}/${repo}/collaborators --jq '.[].login'`,
			true,
		);
		return output.split("\n").filter(Boolean);
	} catch {
		return [];
	}
}

async function createInterviewRepo(args: Args): Promise<void> {
	const {
		candidateName,
		org,
		addCollaborators = true,
		setupSubmission = true,
	} = args;

	log("\n🎯 Blackjack Interview - Repository Setup\n", COLORS.bright);

	// Validate GitHub CLI
	if (!checkGitHubCLI()) {
		log("❌ GitHub CLI (gh) is not installed", COLORS.red);
		log("\nInstall it from: https://cli.github.com/", COLORS.yellow);
		process.exit(1);
	}

	if (!checkGitHubAuth()) {
		log("❌ Not authenticated with GitHub", COLORS.red);
		log("\nRun: gh auth login", COLORS.yellow);
		process.exit(1);
	}

	// Get source repo info
	const sourceRepo = getSourceRepoInfo();
	if (!sourceRepo) {
		log("❌ Could not detect source repository", COLORS.red);
		log(
			"Make sure you're running this from the interview project directory",
			COLORS.yellow,
		);
		process.exit(1);
	}

	log(`📦 Source: ${sourceRepo.owner}/${sourceRepo.repo}`, COLORS.cyan);

	// Generate repository name
	const timestamp = new Date().toISOString().split("T")[0];
	const repoName = `blackjack-interview-${candidateName}-${timestamp}`;
	const ownerPrefix = org || sourceRepo.owner;

	log(`📝 Creating repository: ${ownerPrefix}/${repoName}`, COLORS.blue);

	// Create new private repository
	try {
		const createCmd = org
			? `gh repo create ${org}/${repoName} --private --description "Blackjack Interview for ${candidateName}"`
			: `gh repo create ${repoName} --private --description "Blackjack Interview for ${candidateName}"`;

		execCommand(createCmd);
		log("✅ Repository created", COLORS.green);
	} catch (error) {
		log("❌ Failed to create repository", COLORS.red);
		throw error;
	}

	// Clone the new repository
	const tempDir = `/tmp/${repoName}`;
	log(`\n📥 Cloning new repository to ${tempDir}...`, COLORS.blue);

	try {
		execCommand(`rm -rf ${tempDir}`, true);
		execCommand(`gh repo clone ${ownerPrefix}/${repoName} ${tempDir}`);
	} catch (error) {
		log("❌ Failed to clone repository", COLORS.red);
		throw error;
	}

	// Copy interview files (excluding solution and sensitive files)
	log("\n📋 Copying interview files...", COLORS.blue);

	const excludePatterns = [
		".git",
		"node_modules",
		".next",
		".turbo",
		"dist",
		"build",
		"bun.lock",
		"test-results",
		"playwright-report",
		"ENHANCEMENTS_SUMMARY.md", // Internal doc
		"SOLUTION.md", // If exists
		"bin", // Don't copy the CLI itself
		"scripts", // Don't copy setup scripts
	];

	try {
		// Create rsync exclude args
		const excludeArgs = excludePatterns.map((p) => `--exclude=${p}`).join(" ");

		execCommand(`rsync -av ${excludeArgs} ./ ${tempDir}/`, true);

		// Create a README addition for the candidate
		const candidateReadme = `

---

## 👤 Candidate Information

**Candidate**: ${candidateName}
**Date**: ${timestamp}
**Repository**: ${ownerPrefix}/${repoName}

## 📤 Submission Instructions

When you've completed the challenge:

1. **Commit your changes**:
   \`\`\`bash
   git add .
   git commit -m "Complete blackjack interview challenge"
   git push origin main
   \`\`\`

2. **Create a submission PR**:
   \`\`\`bash
   bun run submit
   \`\`\`

   This will:
   - Run quality checks
   - Create a pull request with your solution
   - Notify the interview team

3. **Wait for review**:
   The team will review your PR and provide feedback.

## 📊 Before Submitting

Make sure to run:
\`\`\`bash
# Run all quality checks
bun run quality

# If all tests pass, including e2e
bun run ci
\`\`\`

Good luck! 🎰
`;

		// Append to README
		execCommand(`echo '${candidateReadme}' >> ${tempDir}/README.md`);

		log("✅ Files copied", COLORS.green);
	} catch (error) {
		log("❌ Failed to copy files", COLORS.red);
		throw error;
	}

	// Commit and push
	log("\n📤 Pushing to new repository...", COLORS.blue);

	try {
		process.chdir(tempDir);
		execCommand("git add .");
		execCommand('git commit -m "Initial interview setup" --allow-empty');
		execCommand("git push origin main");
		log("✅ Pushed to GitHub", COLORS.green);
	} catch (error) {
		log("❌ Failed to push", COLORS.red);
		throw error;
	}

	// Add collaborators
	if (addCollaborators) {
		log("\n👥 Adding team collaborators...", COLORS.blue);

		const collaborators = getSourceRepoCollaborators(
			sourceRepo.owner,
			sourceRepo.repo,
		);

		if (collaborators.length > 0) {
			log(
				`Found ${collaborators.length} collaborators from source repo`,
				COLORS.cyan,
			);

			for (const collaborator of collaborators) {
				try {
					execCommand(
						`gh api repos/${ownerPrefix}/${repoName}/collaborators/${collaborator} -X PUT -f permission=push`,
						true,
					);
					log(`  ✅ Added ${collaborator}`, COLORS.green);
				} catch {
					log(`  ⚠️  Could not add ${collaborator}`, COLORS.yellow);
				}
			}
		} else {
			log("No collaborators found in source repository", COLORS.yellow);
		}
	}

	// Cleanup package.json
	log("\n🔧 Cleaning up package.json...", COLORS.blue);

	try {
		const packageJsonPath = resolve(tempDir, "package.json");
		const packageJson = JSON.parse(readFileSync(packageJsonPath, "utf-8"));

		// Remove bin field since we don't copy the bin directory
		delete packageJson.bin;

		// Remove scripts that depend on excluded directories
		if (packageJson.scripts) {
			delete packageJson.scripts["setup:interview"];
		}

		// Optionally add submission workflow
		if (setupSubmission) {
			packageJson.scripts = packageJson.scripts || {};
			// Note: This assumes scripts/ will be added separately or candidates will implement it
			packageJson.scripts.submit =
				"echo 'TODO: Implement submission script' && exit 1";
		}

		// Write back
		writeFileSync(
			packageJsonPath,
			JSON.stringify(packageJson, null, 2),
			"utf-8",
		);

		log("✅ package.json cleaned up", COLORS.green);
	} catch (error) {
		log("⚠️  Could not cleanup package.json", COLORS.yellow);
	}

	// Final instructions
	log("\n✨ Setup complete!", COLORS.bright + COLORS.green);
	log("\n📋 Next steps:", COLORS.bright);
	log(`\n1. Share repository with candidate:`, COLORS.cyan);
	log(
		`   ${COLORS.blue}https://github.com/${ownerPrefix}/${repoName}${COLORS.reset}`,
	);
	log(`\n2. Send invitation email with access link`, COLORS.cyan);
	log(`\n3. Candidate instructions:`, COLORS.cyan);
	log(
		`   - Clone: ${COLORS.yellow}gh repo clone ${ownerPrefix}/${repoName}${COLORS.reset}`,
	);
	log(`   - Install: ${COLORS.yellow}bun install${COLORS.reset}`);
	log(`   - Start: ${COLORS.yellow}bun dev${COLORS.reset}`);
	log(`   - Submit: ${COLORS.yellow}bun run submit${COLORS.reset}`);
	log(`\n4. Monitor progress at:`, COLORS.cyan);
	log(
		`   ${COLORS.blue}https://github.com/${ownerPrefix}/${repoName}/commits/main${COLORS.reset}\n`,
	);
}

// Parse command line arguments
function parseCliArgs(): Args {
	const { values, positionals } = parseArgs({
		args: process.argv.slice(2),
		options: {
			org: { type: "string", short: "o" },
			"no-collaborators": { type: "boolean" },
			"no-submission": { type: "boolean" },
			help: { type: "boolean", short: "h" },
		},
		allowPositionals: true,
	});

	if (values.help || positionals.length === 0) {
		console.log(`
${COLORS.bright}Blackjack Interview - Repository Setup CLI${COLORS.reset}

${COLORS.bright}USAGE${COLORS.reset}
  bunx create-interview-copy <candidate-name> [options]

${COLORS.bright}ARGUMENTS${COLORS.reset}
  candidate-name    Name of the candidate (e.g., john-doe)

${COLORS.bright}OPTIONS${COLORS.reset}
  -o, --org <org>          GitHub organization (default: use personal account)
  --no-collaborators       Skip adding team members as collaborators
  --no-submission          Skip setting up submission workflow
  -h, --help               Show this help message

${COLORS.bright}EXAMPLES${COLORS.reset}
  # Create interview repo for John Doe
  bunx create-interview-copy john-doe

  # Create in organization
  bunx create-interview-copy jane-smith --org mycompany

  # Create without adding collaborators
  bunx create-interview-copy bob-jones --no-collaborators

${COLORS.bright}REQUIREMENTS${COLORS.reset}
  - GitHub CLI (gh) must be installed and authenticated
  - Must be run from the interview project directory
  - User must have permission to create repos in target org

${COLORS.bright}MORE INFO${COLORS.reset}
  See docs/INTERVIEW_GUIDE.md for detailed setup instructions
`);
		process.exit(0);
	}

	// Safe: we already checked positionals.length > 0
	const candidateName = positionals[0] as string;

	// Validate candidate name
	if (!/^[a-z0-9-]+$/.test(candidateName)) {
		log("❌ Invalid candidate name", COLORS.red);
		log(
			"Use only lowercase letters, numbers, and hyphens (e.g., john-doe)",
			COLORS.yellow,
		);
		process.exit(1);
	}

	return {
		candidateName,
		org: values.org as string | undefined,
		addCollaborators: !values["no-collaborators"],
		setupSubmission: !values["no-submission"],
	};
}

// Main execution
async function main() {
	try {
		const args = parseCliArgs();
		await createInterviewRepo(args);
	} catch (error) {
		log("\n❌ Error occurred:", COLORS.red);
		console.error(error);
		process.exit(1);
	}
}

main();
