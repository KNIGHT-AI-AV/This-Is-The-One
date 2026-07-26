# Security policy

## Supported version

Only the current `main` branch is supported.

## Report a vulnerability privately

Do not open a public issue for a vulnerability, leaked secret, or sensitive personal information.

Use the repository's **Security** tab and select **Report a vulnerability** to start a private GitHub Security
Advisory. Include:

- the affected file, page, or workflow;
- a minimal reproduction;
- the likely impact; and
- a safe way to verify a fix.

Do not include live credentials or private user data. Revoke an exposed credential with its provider before reporting
the code location.

## Repository safety model

- The site contains no runtime secrets.
- Pull requests from forks receive read-only workflow permissions.
- Scheduled write workflows run only from the protected default branch.
- GitHub Actions are pinned to full commit SHAs.
- Secret scanning and push protection are expected to remain enabled.
- Merges require maintainer review.
