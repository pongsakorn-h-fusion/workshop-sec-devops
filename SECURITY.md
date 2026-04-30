# Security policy

This repository is a training baseline for GitHub Enterprise Cloud DevOps automation. It intentionally avoids real secrets, production credentials, and live cloud deployment by default.

## Reporting a finding

For workshop use, report findings in the pull request or through the assigned security owner. For a real pilot repository, replace this section with the organization-approved vulnerability disclosure process.

## Triage loop

1. Confirm the signal source: CodeQL, secret scanning, Dependabot, IaC scan, or manual review.
2. Classify severity and business impact.
3. Assign an owner from engineering, platform, or security.
4. Fix, mitigate, dismiss as false positive, or accept risk with a documented reason.
5. Verify closure in the pull request or scan result.

## Secrets guidance

- Do not commit credentials, tokens, private keys, or connection strings.
- Use GitHub environments and approved secret stores for runtime values.
- Prefer OIDC federation for cloud deployments instead of long-lived cloud secrets.
- Rotate any credential that was exposed, even if it was removed from code later.
