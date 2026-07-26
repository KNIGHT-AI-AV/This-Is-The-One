# This Is The One

> A beautiful blank dashboard. No product plan, no pitch deck, no predetermined destination.

![The oxblood Roman-clay blank dashboard](assets/dashboard-preview.png)

This is a public group project for people who want to build something together and discover what it is by making it.
The starting point is deliberately simple: an empty, luxurious dashboard that fades from oxblood Roman clay into
emerald and antique gold as you scroll. The next useful, strange, delightful, or unexpectedly cool contribution can
become the next part of the project.

**The rule:** bring an idea, make it understandable, and let the community react.

## The first build

The repository currently contains only the visual foundation:

- an intentionally empty responsive dashboard;
- original AI-generated Roman-clay material art;
- a scroll-driven red-to-emerald fade;
- a gold custom cursor for fine pointers;
- restrained motion with reduced-motion support; and
- no analytics, cookies, accounts, backend, or runtime third-party requests.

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
tracking, account, or data collection.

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
├── assets/                       Generated material art and project mark
├── scripts/                      Dependency-free local server and validation
├── .github/                      Contribution forms, policies, and automation
├── index.html                    The blank dashboard
├── styles.css                    Material blend, frame, cursor, and motion
└── script.js                     Scroll and pointer behavior
```

## License

Code and project documentation are available under the [MIT License](LICENSE). By contributing, you agree that your
contribution may be distributed under that license.
