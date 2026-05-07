# Flutter Interview Questions Website - Project Context

> **Note:** This file contains instructions for [Claude Code](https://claude.ai/claude-code) (AI coding assistant). It helps Claude understand the project context when assisting with development. You can safely ignore this file if you're not using Claude Code.

## Project Overview

This is a Next.js-based static website with 460+ Flutter interview questions. The site is optimized for SEO, fast page loads, and high crawlability. All configurable values (analytics, ads, author info) are driven by environment variables — see `.env.example`.

**Goal:** Provide a comprehensive, free, open-source Flutter interview preparation resource

## Technology Stack

- **Framework:** Next.js 15+ with App Router
- **Language:** TypeScript
- **Styling:** Tailwind CSS
- **Deployment:** Vercel (free tier) with static export
- **Data Storage:** JSON files (no database needed)
- **Monetization:** Optional (Google AdSense, configurable via env vars)

## Architecture Decisions

### Why Static Site Generation (SSG)?

**Decision:** Use Next.js with `output: 'export'` for fully static site generation

**Rationale:**
1. ✅ **Maximum SEO:** Pre-rendered HTML = instant content visibility = better search indexing
2. ✅ **Perfect SEO:** All content in HTML at build time = search engines index everything immediately
3. ✅ **Free Hosting:** Vercel provides free hosting for static sites
4. ✅ **Lightning Fast:** No database queries, just serve pre-built HTML
5. ✅ **No Ongoing Costs:** Questions stored as JSON files in repo (no database fees)
6. ✅ **Simple Maintenance:** Edit JSON, rebuild, deploy automatically via git push

**Alternatives Considered:**
- ❌ Firebase/Dynamic Rendering: Slower, worse SEO, unnecessary complexity for static content
- ❌ Server-Side Rendering: Overkill for content that rarely changes
- ❌ Client-Side Rendering: Poor SEO, slower initial load, lower ad revenue

### Content Structure

Questions are stored in `/data/questions.json` with this structure:

```json
{
  "questions": [
    {
      "id": 1,
      "question": "What are data types in Flutter/Dart?",
      "answer": "Detailed explanation...",
      "category": "Dart Basics",
      "difficulty": "Easy",
      "tags": ["dart", "basics", "data-types"],
      "hasCode": false,
      "hasLinks": false,
      "resources": []
    }
  ],
  "categories": [
    {
      "name": "Dart Basics",
      "count": 45,
      "slug": "dart-basics",
      "description": "Fundamental Dart concepts..."
    }
  ]
}
```

**Categories:**
- Dart Basics
- Flutter Basics
- State Management (GetX, BLOC, Riverpod, Provider)
- Architecture Patterns (MVC, MVP, MVVM, Clean Architecture)
- Widgets & UI
- Navigation & Routing
- APIs & Networking
- Database & Storage
- Testing
- Performance & Optimization
- Native Integration
- Tools & DevOps

## Project Structure

```
flutter-interview-questions/
├── src/
│   ├── app/                      # Next.js App Router pages
│   │   ├── layout.tsx            # Root layout with AdSense
│   │   ├── page.tsx              # Home page (all questions)
│   │   ├── questions/[id]/       # Individual question pages
│   │   ├── category/[slug]/      # Category pages
│   │   └── about/                # About page
│   ├── components/               # React components
│   │   ├── QuestionCard.tsx      # Question display component
│   │   ├── SearchBar.tsx         # Client-side search
│   │   ├── CategoryFilter.tsx    # Client-side filter
│   │   ├── AdSense.tsx           # AdSense ad units
│   │   └── Navigation.tsx        # Header/nav
│   ├── lib/                      # Utility functions
│   └── types/                    # TypeScript types
├── data/
│   └── questions.json            # All 303 questions
├── scripts/
│   └── parse-questions.js        # Markdown → JSON parser
├── public/
│   └── ads.txt                   # Google AdSense verification
└── next.config.js                # Next.js config with static export
```

## Development Workflow

### Adding/Updating Questions

1. Edit `/data/questions.json` directly, OR
2. Update source markdown and run `npm run parse-questions`
3. Rebuild with `npm run build`
4. Deploy: `git push` (auto-deploys to Vercel)

### Testing Locally

```bash
npm run dev          # Development server
npm run build        # Build static site
npm run start        # Serve production build locally
```

### Version Management & Changelog (CRITICAL)

**⚠️ BEFORE EVERY GIT COMMIT, YOU MUST:**

1. **Update `/CHANGELOG.md`** - Add changes to [Unreleased] section (MINIMALISTIC approach)
2. **Update version numbers** (if releasing) - package.json, questions.json, version.ts
3. **Then commit** to GitHub

**Complete guide:** `/docs/VERSION_MANAGEMENT.md`

---

### CHANGELOG Update Guidelines (MINIMALISTIC)

**✅ DO (Minimalistic approach):**
- Group changes by category
- Document only major changes
- Keep entries concise and high-level
- Focus on what changed, not every detail

**❌ DON'T:**
- List every single question with full details
- Include lengthy descriptions of question content
- Document minor changes or typo fixes
- Copy entire question answers into CHANGELOG

---

### Examples of Good CHANGELOG Entries:

**✅ Good - Minimalistic:**
```markdown
## [Unreleased]

### Added
- Added 10 new questions to Important category
- Added 5 questions about State Management (Riverpod, BLOC)
- Added 3 questions to APIs & Networking category

### Changed
- Enhanced Q5 with additional code examples
- Updated Dart Basics category descriptions

### Fixed
- Fixed typos in Q15, Q23, Q45
```

**❌ Bad - Too Detailed:**
```markdown
## [Unreleased]

### Added

#### **New Q435: Abstract vs Interface vs Final vs Sealed Classes**

- **Q435:** "What is the difference between Abstract Class vs Interface Class vs Final Class vs Sealed Class?" (Hard)
  - Comprehensive comparison of all four Dart class modifiers
  - Detailed explanation of Abstract classes (all Dart versions)
  - Interface classes (Dart 3.0+) - implementation-only contracts
  - Final classes (Dart 3.0+) - prevent all inheritance
  - [... 20 more lines of details ...]
```

---

### Quick Workflow:

```bash
# Step 1: Update CHANGELOG.md (MINIMALISTIC)
## [Unreleased]
### Added
- Added 3 new questions to Important category

# Step 2: If releasing, bump version in all files:
# - CHANGELOG.md (move [Unreleased] to new version)
# - package.json ("version": "1.2.0")
# - data/questions.json (metadata.version: "1.2.0")
# - src/lib/version.ts (APP_VERSION = '1.2.0')

# Step 3: Commit and push
git add .
git commit -m "Your descriptive message"
git push origin develop

# Step 4: If releasing, create git tag
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin v1.2.0
```

**Always keep CHANGELOG.md minimalistic and focused on major changes!**

See `/docs/VERSION_MANAGEMENT.md` for detailed instructions and examples.

## SEO Optimization

### Metadata Strategy

- **Unique titles** for each page type (home, category, question)
- **Descriptions** optimized for search intent
- **Keywords** targeting Flutter developers preparing for interviews
- **Structured data** (JSON-LD FAQPage schema) for rich snippets
- **Open Graph tags** for social media sharing

### URL Structure

- Home: `/`
- Categories: `/category/dart-basics/`, `/category/state-management/`
- Questions: `/questions/1/`, `/questions/2/`, etc.
- About: `/about/`

All URLs have trailing slashes for consistency.

### Sitemap

Auto-generated during build with `next-sitemap`. Includes:
- All 303 question pages
- All category pages
- Home and about pages

## Performance Targets

### Core Web Vitals

- **LCP (Largest Contentful Paint):** < 2.5s
- **FID (First Input Delay):** < 100ms
- **CLS (Cumulative Layout Shift):** < 0.1

### Lighthouse Scores (Target)

- Performance: 90+
- SEO: 100
- Best Practices: 90+
- Accessibility: 90+

## Deployment

### Vercel Configuration

```bash
# Install Vercel CLI
npm i -g vercel

# Deploy to production
vercel --prod
```

**Auto-deployment:** Connected to GitHub repo. Every push to `main` triggers rebuild.

## Coding Standards

### TypeScript

- Strict mode enabled
- No `any` types (use `unknown` or proper typing)
- Export types alongside components

### React/Next.js

- Use Server Components by default (App Router)
- Client Components only when needed (`'use client'` directive)
- Async components for data fetching where possible

### Styling

- Tailwind CSS utility classes
- Component-specific styles in same file
- Dark mode support via Tailwind classes

### File Naming

- Components: PascalCase (`QuestionCard.tsx`)
- Utilities: camelCase (`formatDate.ts`)
- Types: PascalCase (`Question.ts`)

## Future Enhancements

### Phase 1 (Post-MVP)

- [ ] User comments on questions
- [ ] Difficulty voting system
- [ ] Bookmark questions (localStorage)
- [ ] Progress tracking

### Phase 2

- [ ] Mock interview simulator
- [ ] User accounts with saved progress
- [ ] Community-contributed answers
- [ ] Job board for Flutter developers

### Phase 3

- [ ] Flutter mobile app (reuse questions.json)
- [ ] Offline access
- [ ] Daily push notifications with questions
- [ ] Spaced repetition learning algorithm

## Common Issues & Solutions

### Issue: Build fails with "Cannot find module"

**Solution:**
- Run `npm install` to ensure all dependencies are installed
- Check that `data/questions.json` exists
- Verify import paths use `@/` alias correctly

### Issue: SEO not indexing pages

**Solution:**
- Submit sitemap to Google Search Console
- Verify `robots.txt` allows crawling
- Check that pages have unique titles and descriptions
- Use Google's URL Inspection tool to debug

## Custom Instructions for Claude

### Answer Writing Guidelines

When writing or editing answers in `data/questions.json`:

1. **Formatting Standards:**
   - Always specify language for code blocks (e.g., ```dart, ```javascript)
   - Use tables for comparison questions ("X vs Y", "Difference between")
   - Include practical code examples
   - Add links to official documentation where relevant
   - Use proper markdown formatting (see `/docs/ANSWER_FORMAT_GUIDE.md`)

2. **Content Quality:**
   - Keep answers concise but comprehensive (300-500 words ideal)
   - Include real-world use cases
   - Explain WHY, not just WHAT
   - Add best practices and common pitfalls
   - Reference Flutter/Dart official docs

3. **Code Examples:**
   - Provide complete, runnable examples
   - Use meaningful variable names
   - Add inline comments for complex logic
   - Follow Dart style guide conventions
   - Keep examples under 30 lines when possible

### Supported Answer Formats

**Full documentation:** `/docs/ANSWER_FORMAT_GUIDE.md`

#### Text Formatting
```markdown
**Bold text**          → Bold rendering
*Italic text*          → Italic rendering
`inline code`          → Gray background, monospace font
~~strikethrough~~      → Text with line through it
```

#### Lists
```markdown
* Bullet point         → Unordered list with bullets
1. Numbered item       → Ordered list with numbers
  * Nested item        → Indented nested lists
- [x] Completed task   → Checkbox (checked)
- [ ] Pending task     → Checkbox (unchecked)
```

#### Links
```markdown
[Link text](url)                    → Blue clickable link (opens new tab)
https://flutter.dev                 → Auto-linked plain URL (opens new tab)
```

#### Code Blocks
````markdown
```dart
void main() {
  print('Hello');
}
```
````

**Features:**
- Syntax highlighting (VS Code Dark Plus theme)
- Language label (top-left corner): "DART"
- Copy button (top-right corner)
- Max height 400px with scroll
- Dark background (#1e1e1e)

**Supported languages:**
`dart`, `kotlin`, `swift`, `java`, `javascript`, `typescript`, `html`, `css`, `python`, `json`, `yaml`, `bash`, `sql`, `xml`

#### Tables
```markdown
| Feature | Option A | Option B |
|---------|----------|----------|
| State   | Mutable  | Immutable|
| Speed   | Slower   | Faster   |
```

**Features:**
- Blue header row with white uppercase text
- Zebra striping (even rows = gray background)
- Hover effect (blue highlight on rows)
- Horizontal scroll on mobile
- Rounded corners with shadow

**Alignment:**
```markdown
| Left | Center | Right |
|:-----|:------:|------:|
```

#### Headings
```markdown
## Main Section        → Large heading (24px, bold)
### Subsection         → Medium heading (20px, bold)
```

⚠️ **Never use `#` (H1)** - Reserved for page title "Answer"

#### Blockquotes
```markdown
> Important note
> Multiple lines supported
```

**Style:** Blue left border, light blue background, italic text

#### Horizontal Rules
```markdown
---                    → Gray horizontal line with spacing
```

#### Complex Example
````markdown
## Difference Between StatefulWidget and StatelessWidget

### Comparison Table

| Feature | StatefulWidget | StatelessWidget |
|---------|----------------|-----------------|
| State   | Mutable        | Immutable       |
| Rebuild | Can use `setState()` | Cannot rebuild |

### StatefulWidget Example

```dart
class Counter extends StatefulWidget {
  @override
  _CounterState createState() => _CounterState();
}

class _CounterState extends State<Counter> {
  int count = 0;

  @override
  Widget build(BuildContext context) {
    return Text('Count: $count');
  }
}
```

### Key Points

* Use **StatefulWidget** for dynamic content
* Use **StatelessWidget** for static content
* Always prefer `const` constructors when possible

> **Important:** Choose the right widget type for better performance.

Learn more at [Flutter Documentation](https://flutter.dev/docs).
````

#### Format Checklist for Answers

When writing answers, ensure:
- [x] Language specified for all code blocks (e.g., ```dart)
- [x] Tables used for comparisons/differences
- [x] Links open in new tab (automatic)
- [x] Inline code used for technical terms (`setState`, `BuildContext`)
- [x] Proper heading hierarchy (##, ### only)
- [x] Blank lines between sections
- [x] Code examples are complete and runnable
- [x] No images used (not supported)
- [x] No HTML embeds (limited support)

#### Common Mistakes to Avoid

❌ **Wrong:**
````markdown
```
// No language specified
void main() {}
```
````

✅ **Correct:**
````markdown
```dart
// Language specified
void main() {}
```
````

❌ **Wrong:**
```markdown
setState() updates the state  // Not marked as code
```

✅ **Correct:**
```markdown
`setState()` updates the state  // Marked as inline code
```

❌ **Wrong:**
```markdown
| No | Spacing |
|Around|Pipes|
```

✅ **Correct:**
```markdown
| Proper | Spacing |
|--------|---------|
| Around | Pipes   |
```

### Development Workflow

1. **Before Making Changes:**
   - Read existing code structure first
   - Check if similar patterns exist in the codebase
   - Review relevant documentation in `/docs/`
   - Ask for clarification if requirements are unclear

2. **After Making Changes:**
   - Run `npm run build` to verify no errors
   - Check that all 382 pages build successfully
   - Test changes in development mode (`npm run dev`)
   - Verify mobile responsiveness if UI changes made

3. **Git Commit Standards:**
   - Use descriptive commit messages
   - Include "what" and "why" in commit body
   - Add "Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
   - Never force push to main branch
   - Ask before pushing to remote

4. **CHANGELOG Updates (MINIMALISTIC):**
   - **Always update CHANGELOG.md** before committing
   - **Keep entries concise** - only major changes
   - **Group by category** (e.g., "Added 5 questions to Important category")
   - **Don't list every question** with full details
   - **Examples:**
     - ✅ "Added 10 new questions to Important category"
     - ✅ "Enhanced State Management questions with Riverpod examples"
     - ❌ "Q435: What is the difference between Abstract... [20 lines of details]"

### Code Standards

1. **TypeScript:**
   - Use strict mode
   - Avoid `any` type (use proper types)
   - Export types alongside components
   - Add JSDoc comments for complex functions

2. **React/Next.js:**
   - Use Server Components by default
   - Client Components only when needed (`'use client'`)
   - Prefer functional components
   - Keep components focused (single responsibility)

3. **Styling:**
   - Use Tailwind CSS classes only
   - No inline styles
   - Follow responsive design patterns (mobile-first)
   - Maintain consistency with existing components

### Important Reminders

- ✅ Always backup/read files before overwriting
- ✅ Test on mobile viewport (375px, 768px, 1280px)
- ✅ Keep bundle size reasonable (< 500KB per page)
- ✅ Maintain accessibility (proper ARIA labels, semantic HTML)
- ✅ Follow SEO best practices (meta tags, structured data)
- ⚠️ Never modify `questions.json` without explicit permission
- ⚠️ Be cautious with database/data structure changes
- ⚠️ Ask before making breaking changes

### Project Goals

Remember that this project aims to:
1. Provide high-quality Flutter interview preparation
2. Maintain fast load times and SEO optimization
3. Keep content free, open-source, and accessible
4. Welcome community contributions

All changes should align with these goals.
