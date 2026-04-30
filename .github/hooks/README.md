# Agent hook pilot notes

This folder is a workshop baseline for GitHub Enterprise Cloud DevOps automation. It intentionally avoids real secrets, production credentials, and live cloud deployment by default. For a real pilot repository, replace this content with the organization-approved vulnerability disclosure process and security policy.

Start with low-friction controls:

1. Audit-only logging for high-risk actions like secret scanning, Dependabot alerts, and CodeQL results.
2. Formmatter or test reminders for secure coding practices.
3. Review prompts for changes under `.github/workflows`.
4. Block rule only for clearly unsafe actions, like pushing to protected branches without PRs or reviews.