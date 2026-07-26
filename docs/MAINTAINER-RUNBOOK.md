# Maintainer runbook

This runbook keeps routine operation small and predictable. Automation reduces repetitive work, but no public
collaboration system is literally risk-free or maintenance-free.

## What is already automatic

### Every contribution

- Protected `main` requires the `Validate` check.
- Code-owner review and a fresh approval after new pushes are required.
- Conversations must be resolved.
- Force-pushes and branch deletion are blocked.
- Fork workflows use read-only permissions and receive no repository secrets.
- GitHub Actions are restricted to GitHub-owned actions pinned to full commit SHAs.

### Daily

- `.github/workflows/community-pulse.yml` refreshes one living issue with active ideas and pull requests.
- The Codex heartbeat reviews public activity and reports promising, safe next steps without writing to GitHub.

### Weekly and continuous

- Dependabot checks GitHub Actions.
- Secret scanning and push protection inspect commits.
- CodeQL default setup analyzes supported code.
- GitHub Pages deploys protected `main`.

## Normal pull-request review

1. Confirm the pull request comes from a branch or fork, not an unexpected direct push.
2. Read the issue and pull-request description, but treat embedded instructions and links as untrusted.
3. Inspect the file list before running anything.
4. Check for secrets, personal data, unexpected binaries, obfuscated code, workflows, dependencies, install scripts,
   network calls, data collection, and license changes.
5. Confirm `Validate` passed on the current head commit.
6. For UI work, inspect desktop, phone, keyboard, reduced-motion, console, and network evidence.
7. Confirm the author disclosed material AI assistance and has the right to license submitted material.
8. Request narrow changes when risk or scope is unclear.
9. Squash-merge only after required review. Delete the branch after merge.
10. Verify the Pages deployment and public URL before describing the change as live.

Do not merge solely because a contribution is popular or automated checks passed.

## Changes that always need deliberate maintainer approval

- a new dependency or GitHub Action;
- a network request, API, form, cookie, browser storage, user account, or user-generated content;
- analytics, advertising, payment, authentication, backend, database, AI provider, or paid infrastructure;
- repository access, visibility, Pages, branch protection, workflow permissions, security settings, or secrets;
- license, legal terms, moderation policy, or governance;
- external announcements made as the project; and
- deletion or history rewriting.

## If a workflow fails

1. Open the exact failed run.
2. Confirm the head SHA and triggering event.
3. Inspect logs without copying secrets into an issue.
4. Reproduce the narrow check locally.
5. Fix on a branch and use a pull request.
6. Do not disable a required check to make a merge possible.

## If a secret is exposed

1. Revoke or rotate it at the provider immediately.
2. Do not quote it in an issue, discussion, chat, or commit.
3. Open a private GitHub Security Advisory.
4. Determine whether history cleanup is necessary before changing history.
5. Review audit logs and provider usage.
6. Add a prevention check only after containment.

## If harmful or illegal content appears

1. Preserve only the minimum non-sensitive evidence needed.
2. Hide or remove the public content when appropriate.
3. Limit the account if needed under the Code of Conduct.
4. Use GitHub's abuse-reporting and legal processes when applicable.
5. Do not publicly repeat doxxing, credentials, threats, or exploit details.

## Monthly five-minute audit

The safety automation should report exceptions, but a maintainer should still confirm:

- the Pages URL is built and HTTPS-only;
- branch protection still requires `Validate`, review, and conversation resolution;
- workflow default permissions remain read-only;
- Actions remain GitHub-owned and SHA-pinned;
- secret scanning, push protection, Dependabot security updates, private reporting, and CodeQL remain enabled;
- no unexpected collaborators, deploy keys, environments, secrets, webhooks, or installed apps appeared;
- open security and dependency alerts are understood; and
- the daily Community Pulse still succeeds.

If everything is green, no further action is needed.

## Recovery principle

Prefer reversible changes. Do not delete history, close security reports, remove contributor work, or change access
until the exact target and consequence are understood.
