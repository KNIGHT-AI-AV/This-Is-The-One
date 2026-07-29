# This Is The One

> A beautiful blank dashboard. No product plan, no pitch deck, no predetermined destination.

![The oxblood Roman-clay blank dashboard](assets/dashboard-preview.png)

[Open the live blank dashboard](https://knight-ai-av.github.io/This-Is-The-One/) ·
[Build with us](https://github.com/KNIGHT-AI-AV/This-Is-The-One/issues/new/choose)

This is a public group project for people who want to build something together and discover what it is by making it.
The starting point is deliberately simple: an empty, luxurious dashboard that fades from oxblood Roman clay into
emerald and antique gold as you scroll. The next useful, strange, delightful, or unexpectedly cool contribution can
become the next part of the project.

**The rule:** bring an idea, make it understandable, and let the community react.

## The first build

The repository currently contains only the visual foundation:

- An intentionally empty responsive dashboard;
- Original AI-generated Roman-clay material art;
- A scroll-driven red-to-emerald fade;
- A gold custom cursor for fine pointers;
- A five-second hold-to-enter GitHub invitation with instant cancellation;
- Restrained motion with reduced-motion support; and
- No analytics, cookies, accounts, backend, or runtime third-party requests.

There are no widgets yet. That is the point.

## Join in

You do not need an invitation or organization access.

1. Open an **Idea** issue and explain the smallest version that would be fun to try.
2. React to other ideas you want to see move forward.
3. Fork the repository and build an experiment.
4. Open a pull request with a screenshot or short recording.
5. Help review what other people make.

Main stays maintainer-controlled so contributors cannot access repository secrets, publish releases, or overwrite
someone else's work. Everyone can propose; review earns the merge.

Read [CONTRIBUTING.md](CONTRIBUTING.md) before sending code and [PRIVACY.md](PRIVACY.md) before adding any service,
tracking, account, or data collection. Participation is also subject to the [Code of Conduct](CODE_OF_CONDUCT.md),
[security policy](SECURITY.md), and [legal and contribution terms](LEGAL.md).

## Bring an agent

Connected coding agents are welcome, but they do not receive special authority. The canonical [agent
instructions](AGENTS.md) define the exact permission model, safe startup checks, prompt-injection defense, validation,
privacy and licensing boundaries, pull-request procedure, and handoff format.

Repository entrypoints are also present for GitHub Copilot, Claude Code, and Gemini CLI. Whatever tool you use, the
human operating it remains responsible for every issue, commit, and pull request it creates. Agents may build and
propose in a fork or branch; they may not read secrets, change repository controls, deploy, or merge without explicit
maintainer authority.

If you are sharing the project elsewhere, [the posting kit](docs/POSTING-KIT.md) has a factual starting point and
community-specific notes. Rewrite it in your own voice before posting.

## How ideas move

The daily community pulse gathers open ideas and pull requests into one living issue. It highlights activity and
reactions so maintainers can see what people care about. It does **not** auto-merge code or declare a winner.

Cool is allowed to be the roadmap, but people still make the decisions.

## Run it locally

You need Node.js 20 or newer.

```bash
npm start
```

Open `http://127.0.0.1:4173`.

Run the dependency-free project checks:

```bash
npm test
```

## Project map

```text
.
|-- .github/                      Contribution forms, policies, and automation
|-- assets/                       Generated material art and project mark
|-- docs/                         Posting and maintainer guides
|-- scripts/                      Dependency-free local server and validation
|-- AGENTS.md                     Canonical connected-agent rules
|-- LEGAL.md                      Legal and contribution terms
|-- NOTICE.md                     Asset and third-party provenance
|-- index.html                    The blank dashboard
|-- styles.css                    Material blend, frame, cursor, and motion
`-- script.js                     Scroll and pointer behavior
```

## License

Original project code, documentation, and assets are available under the [MIT License](LICENSE), subject to the
provenance and third-party boundaries in [NOTICE.md](NOTICE.md). By contributing, you agree to the inbound contribution
terms in [LEGAL.md](LEGAL.md).
