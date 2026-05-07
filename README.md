# Flutter Interview Questions

[![MIT License](https://img.shields.io/badge/Code-MIT-blue.svg)](./LICENSE)
[![CC BY-SA 4.0](https://img.shields.io/badge/Content-CC%20BY--SA%204.0-orange.svg)](./LICENSE-CONTENT)
[![Contributions Welcome](https://img.shields.io/badge/contributions-welcome-brightgreen.svg)](./CONTRIBUTING.md)
[![Next.js](https://img.shields.io/badge/Next.js-15-black.svg)](https://nextjs.org/)

A comprehensive, open-source collection of **468 Flutter and Dart interview questions** with detailed answers, code examples, and comparison tables — built with Next.js and optimized for SEO.

**Live Site:** [https://flutterinterview.dev](https://flutterinterview.dev)

---

## Features

- **468 interview questions** across 24 categories with detailed markdown answers
- **3 difficulty levels** — Easy (205), Medium (222), Hard (41)
- **Full-text search** — search by keyword, category, tag, or question number
- **Category filtering** — browse questions by topic with a sidebar filter
- **Syntax-highlighted code blocks** — VS Code Dark Plus theme with copy button, supports Dart, Kotlin, Swift, Java, JS, TS, Python, and more
- **Comparison tables** — styled tables with zebra striping and hover effects for "X vs Y" questions
- **Pagination** — top and bottom pagination with smooth scroll-to-top
- **SEO optimized** — structured data (JSON-LD), unique meta tags per page, auto-generated sitemap
- **Fully static** — pre-rendered HTML, no server or database needed
- **Responsive** — mobile-first design optimized for 375px, 768px, and 1280px+
- **Zero config for forks** — works out-of-the-box without any environment variables

## Categories

| Category | Category | Category |
|----------|----------|----------|
| Flutter Basics | Dart Basics | State Management |
| Architecture | Widgets & UI | APIs & Networking |
| Async Programming | Database & Storage | Navigation & Routing |
| Performance & Optimization | Native Integration | Testing & Tools |
| OOP Concepts | Security | Advanced Concepts |
| Third-Party Libraries | Web & Cross-Platform | Cloud/Backend |
| Monitoring & Analytics | DSA | Automation |
| Native Android | General | Important |

## Tech Stack

| Layer | Technology | Version |
|-------|-----------|---------|
| Framework | Next.js (App Router, Static Export) | 15.1.6 |
| Language | TypeScript | 5.x |
| UI | React | 19.x |
| Styling | Tailwind CSS | 3.4.17 |
| Markdown | react-markdown + remark-gfm | 10.x |
| Code Highlighting | react-syntax-highlighter (Prism) | 15.5.0 |
| Sitemap | next-sitemap | 4.2.3 |
| Content | JSON (`data/questions.json`) | — |
| Deployment | Vercel (static export) | — |

## Quick Start

```bash
# Clone the repository
git clone https://github.com/namma-flutter/flutter-interview-prep.git
cd flutter-interview-prep

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

The site runs at `http://localhost:3000` with zero configuration required.

## Project Structure

```
├── data/
│   └── questions.json          # All 468 questions & answers
├── src/
│   ├── app/                    # Next.js App Router pages
│   │   ├── page.tsx            # Home — search, filter, paginated list
│   │   ├── questions/[id]/     # Individual question pages
│   │   ├── category/[slug]/    # Category pages
│   │   ├── categories/         # Browse all categories
│   │   ├── about/              # About page
│   │   ├── changelog/          # Changelog page
│   │   ├── privacy/            # Privacy policy
│   │   └── not-found.tsx       # 404 page
│   ├── components/             # React components
│   │   ├── AnswerRenderer.tsx  # Markdown answer renderer
│   │   ├── CodeBlock.tsx       # Syntax-highlighted code blocks
│   │   ├── QuestionCard.tsx    # Question card component
│   │   ├── SearchBar.tsx       # Search input
│   │   ├── CategoryFilter.tsx  # Category sidebar filter
│   │   ├── Navigation.tsx      # Header navigation
│   │   └── Footer.tsx          # Footer with version info
│   ├── config/
│   │   └── site.ts             # Centralized site configuration
│   ├── lib/                    # Utility functions
│   └── types/                  # TypeScript types
├── scripts/
│   └── validate-questions.js   # JSON validator for CI
├── docs/                       # Contributor documentation
├── .github/                    # CI workflows, issue templates
└── .env.example                # Environment variable template
```

## Contributing

We welcome contributions! Whether it's adding new questions, improving answers, fixing bugs, or enhancing the UI.

See **[CONTRIBUTING.md](./CONTRIBUTING.md)** for detailed guidelines.

### Quick contribution ideas

- Add new interview questions to underrepresented categories
- Improve existing answers with better code examples or comparison tables
- Fix typos or inaccuracies in answers
- Add accessibility improvements
- Improve mobile responsiveness

### Adding a new question

See **[docs/HOW_TO_ADD_A_QUESTION.md](./docs/HOW_TO_ADD_A_QUESTION.md)** for the full step-by-step guide.

## Configuration

The project uses environment variables for all configurable values. Copy `.env.example` to `.env.local`:

```bash
cp .env.example .env.local
```

| Variable | Purpose | Default |
|----------|---------|---------|
| `NEXT_PUBLIC_SITE_URL` | Site URL for sitemaps and schema | `http://localhost:3000` |
| `NEXT_PUBLIC_SITE_NAME` | Site name | `Flutter Interview Questions` |
| `NEXT_PUBLIC_AUTHOR_LINKEDIN` | LinkedIn URL (shown in contact section) | — |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics ID | — (disabled) |
| `NEXT_PUBLIC_ADSENSE_ENABLED` | Enable Google AdSense | `false` |
| `NEXT_PUBLIC_ADSENSE_PUBLISHER_ID` | AdSense publisher ID | — |
| `NEXT_PUBLIC_BMC_USERNAME` | Buy Me a Coffee username | — |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | Google Search Console | — |

Forks work out-of-the-box without any env vars — analytics and ads are disabled by default.

## Deployment

### Vercel (recommended)

1. Fork the repository
2. Import into [Vercel](https://vercel.com)
3. Set environment variables in Vercel dashboard (optional)
4. Every push to `main` auto-deploys

### Static Export

```bash
npm run build
# Output in ./out/ — deploy to any static host (Netlify, GitHub Pages, etc.)
```

## Available Scripts

| Script | Description |
|--------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build static site + generate sitemap |
| `npm run start` | Serve production build locally |
| `npm run lint` | Run ESLint |
| `node scripts/validate-questions.js` | Validate questions.json structure |

## Documentation

| Guide | Description |
|-------|-------------|
| [CONTRIBUTING.md](./CONTRIBUTING.md) | How to contribute |
| [docs/HOW_TO_ADD_A_QUESTION.md](./docs/HOW_TO_ADD_A_QUESTION.md) | Step-by-step guide to add questions |
| [docs/ANSWER_FORMAT_GUIDE.md](./docs/ANSWER_FORMAT_GUIDE.md) | Answer formatting standards |
| [docs/VERSION_MANAGEMENT.md](./docs/VERSION_MANAGEMENT.md) | Version and release process |
| [docs/LOCAL_TESTING_GUIDE.md](./docs/LOCAL_TESTING_GUIDE.md) | Local development setup |

## License

This project uses **dual licensing**:

- **Code** (`src/`, `scripts/`, config files) — [MIT License](./LICENSE)
- **Content** (`data/` — questions & answers) — [CC BY-SA 4.0](./LICENSE-CONTENT)

See [NOTICE.md](./NOTICE.md) for attribution details.

## Author & Maintainers

<table>
  <tr>
    <td><strong>Created by</strong></td>
    <td><a href="https://github.com/venkat9507"><strong>Venkat Raman</strong></a> — Senior Flutter Developer with 7+ years of experience</td>
  </tr>
  <tr>
    <td><strong>Maintained by</strong></td>
    <td><a href="https://github.com/namma-flutter"><strong>namma-flutter</strong></a></td>
  </tr>
</table>

---

If you find this project helpful, ⭐ **star the repo** and share it with fellow Flutter developers!
