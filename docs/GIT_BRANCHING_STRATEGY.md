# Git Branching Strategy Guide

**Project:** Flutter Interview Questions Website
**Current Setup:** Single `develop` branch
**Recommended:** GitHub Flow (simplified for solo developer)

---

## Table of Contents

1. [Current Situation](#current-situation)
2. [Popular Branching Strategies](#popular-branching-strategies)
3. [Recommended Strategy](#recommended-strategy)
4. [Implementation Guide](#implementation-guide)
5. [Branch Naming Conventions](#branch-naming-conventions)
6. [Workflow Examples](#workflow-examples)
7. [CI/CD Integration](#cicd-integration)

---

## Contributing from a Fork (Open Source Contributors)

If you're an external contributor:

1. **Fork** the repository on GitHub
2. **Clone** your fork locally
3. Create a **feature branch** from `develop`
4. Make your changes and commit
5. **Push** to your fork
6. Open a **Pull Request** from your fork's branch to `upstream/develop`

```bash
# One-time setup
git clone https://github.com/<your-username>/flutter-interview-prep.git
cd flutter-interview-prep
git remote add upstream https://github.com/namma-flutter/flutter-interview-prep.git

# Before starting new work
git checkout develop
git pull upstream develop

# Create feature branch and work
git checkout -b feature/my-change
# ... make changes ...
git push origin feature/my-change
# Then open PR on GitHub targeting develop
```

---

## Current Situation

**Branches:**
- `develop` - Currently your only branch (active development)

**Issues:**
- No production branch
- No way to rollback if deployment breaks
- No distinction between development and production code
- Risky direct deployments

---

## Popular Branching Strategies

### 1. Git Flow (Most Comprehensive)

```
main (production)
  └── develop (integration)
       ├── feature/add-questions
       ├── feature/improve-seo
       ├── release/1.8.0
       └── hotfix/critical-bug
```

**Branches:**
- `main` - Production-ready code
- `develop` - Integration branch for features
- `feature/*` - New features
- `release/*` - Release preparation
- `hotfix/*` - Emergency production fixes

**Pros:**
- Very organized
- Clear separation of concerns
- Good for large teams

**Cons:**
- Complex for solo developers
- Overhead for simple projects
- Slow deployment cycle

**Best For:** Large teams, complex release cycles

---

### 2. GitHub Flow (Simple & Popular) ⭐ **RECOMMENDED**

```
main (production)
  ├── feature/add-cloud-questions
  ├── feature/improve-adsense
  └── hotfix/broken-links
```

**Branches:**
- `main` - Always deployable, production code
- `feature/*` - All changes (features, fixes, content)

**Pros:**
- Simple and easy to understand
- Fast deployment
- Works great for continuous deployment
- Perfect for solo developers

**Cons:**
- Less structured than Git Flow
- No dedicated development branch

**Best For:** Solo developers, projects with frequent deployments, Vercel/Netlify hosting

---

### 3. GitLab Flow (Environment-Based)

```
main (production)
  ├── staging
  │    └── feature/new-content
  └── development
       └── feature/experimental
```

**Branches:**
- `main` - Production
- `staging` - Pre-production testing
- `development` - Active development
- `feature/*` - Feature branches

**Pros:**
- Environment-specific branches
- Good for staged deployments
- Clear deployment pipeline

**Cons:**
- More branches to maintain
- Requires multiple environments

**Best For:** Projects with staging environments, QA teams

---

### 4. Trunk-Based Development (Minimal)

```
main (production + development)
  ├── feature/quick-fix (very short-lived)
  └── feature/small-change (deleted after merge)
```

**Branches:**
- `main` - Everything
- Very short-lived feature branches (< 1 day)

**Pros:**
- Simplest possible
- Fastest integration
- Minimal overhead

**Cons:**
- Requires excellent testing
- Risky for solo developers
- Need feature flags

**Best For:** Very experienced teams, excellent CI/CD

---

## Recommended Strategy: **GitHub Flow**

For your Flutter Interview Questions site, I recommend **GitHub Flow** because:

✅ **Simple** - Easy to understand and maintain alone
✅ **Fast** - Quick deployments to Vercel
✅ **Safe** - `main` always deployable
✅ **Flexible** - Works for features, fixes, and content updates
✅ **Industry Standard** - Used by GitHub, Vercel, Netlify

---

## Implementation Guide

### Step 1: Create `main` Branch

```bash
# Create main branch from current develop
git checkout develop
git pull origin develop
git checkout -b main
git push -u origin main
```

### Step 2: Set `main` as Default Branch

**On GitHub:**
1. Go to repository settings
2. Click "Branches" in sidebar
3. Change default branch to `main`
4. Click "Update"

### Step 3: Configure Vercel Deployment

**Production (main):**
- Deploy from: `main` branch
- URL: `https://flutterinterview.dev`
- Auto-deploy: Yes

**Preview (feature branches):**
- Deploy from: All branches
- URL: `https://[branch-name]-flutterinterview.vercel.app`
- Auto-deploy: Yes (for previews)

### Step 4: Protect `main` Branch

**On GitHub:**
1. Settings → Branches → Add rule
2. Branch name pattern: `main`
3. Enable:
   - ✅ Require pull request before merging
   - ✅ Require status checks to pass (if using CI/CD)
   - ✅ Include administrators (optional)

### Step 5: Update Local Git Config

```bash
# Set main as default branch locally
git config --global init.defaultBranch main

# Update your local repository
git branch -m develop main
git fetch origin
git branch -u origin/main main
```

---

## Branch Naming Conventions

### Feature Branches

**Format:** `feature/short-description`

```bash
feature/add-navigation-questions
feature/improve-search-performance
feature/update-adsense-ads
```

### Bug Fixes

**Format:** `fix/short-description`

```bash
fix/broken-category-links
fix/mobile-responsive-issues
fix/incorrect-answer-formatting
```

### Hotfixes (Critical Production Bugs)

**Format:** `hotfix/short-description`

```bash
hotfix/site-down-error
hotfix/adsense-not-loading
hotfix/broken-sitemap
```

### Content Updates

**Format:** `content/short-description`

```bash
content/add-50-new-questions
content/update-flutter-3-answers
content/fix-code-examples
```

### Chores (Maintenance, Dependencies)

**Format:** `chore/short-description`

```bash
chore/update-dependencies
chore/improve-build-performance
chore/cleanup-unused-files
```

---

## Workflow Examples

### Workflow 1: Adding New Questions

```bash
# 1. Start from main
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b content/add-riverpod-questions

# 3. Make changes
# Edit data/questions.json
# Add new Riverpod questions

# 4. Commit changes
git add data/questions.json
git commit -m "content: Add 10 new Riverpod state management questions

- Add advanced Riverpod patterns
- Include code examples
- Update category count

Questions added: 405-414"

# 5. Push to GitHub
git push -u origin content/add-riverpod-questions

# 6. Create Pull Request on GitHub
# Review preview deployment on Vercel
# Merge to main when ready

# 7. Clean up
git checkout main
git pull origin main
git branch -d content/add-riverpod-questions
```

---

### Workflow 2: Fixing a Bug

```bash
# 1. Start from main
git checkout main
git pull origin main

# 2. Create fix branch
git checkout -b fix/category-page-404

# 3. Fix the bug
# Edit src/lib/categoryUtils.ts

# 4. Test locally
npm run build
npm run start
# Test the fix

# 5. Commit and push
git add src/lib/categoryUtils.ts
git commit -m "fix: Resolve 404 error on category pages

- Fixed slug generation for categories with special chars
- Added proper URL encoding
- Tested all 22 category pages"

git push -u origin fix/category-page-404

# 6. Create PR, review, merge
# 7. Clean up branch
```

---

### Workflow 3: Emergency Hotfix (Production Down)

```bash
# 1. URGENT: Create hotfix from main immediately
git checkout main
git pull origin main
git checkout -b hotfix/site-crash-on-question-404

# 2. Fix the critical issue
# Make minimal changes to fix only

# 3. Test quickly
npm run build

# 4. Commit with clear message
git add .
git commit -m "hotfix: Fix site crash on missing questions

CRITICAL: Site was crashing when question ID not found
- Added proper error handling
- Show 404 page instead of crash
- Tested with invalid IDs

Issue: Users getting white screen
Fix: Graceful 404 handling"

# 5. Push and merge IMMEDIATELY
git push -u origin hotfix/site-crash-on-question-404

# 6. Create PR and merge to main RIGHT AWAY
# 7. Verify deployment
# 8. Clean up branch
```

---

### Workflow 4: Multiple Developers (Future)

```bash
# Developer 1: Adding questions
git checkout -b content/add-bloc-questions

# Developer 2: Improving SEO
git checkout -b feature/improve-meta-tags

# Both can work simultaneously
# Merge to main when ready
# No conflicts if working on different files
```

---

## CI/CD Integration

### Vercel Automatic Deployments

**Production Deployment (main):**
```yaml
Branch: main
Auto-deploy: Yes
URL: https://flutterinterview.dev
```

**Preview Deployments (all branches):**
```yaml
Branch: feature/*, fix/*, content/*
Auto-deploy: Yes
URL: https://[branch-name]-flutterinterview.vercel.app
Comment on PR with preview link
```

---

### GitHub Actions (Optional - Future)

Create `.github/workflows/ci.yml`:

```yaml
name: CI/CD Pipeline

on:
  pull_request:
    branches: [main]
  push:
    branches: [main]

jobs:
  build-and-test:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Lint code
        run: npm run lint

      - name: Build site
        run: npm run build

      - name: Validate questions.json
        run: node scripts/validate-questions.js

      - name: Check for broken links (optional)
        run: npm run check-links
```

---

## Pull Request Template

Create `.github/pull_request_template.md`:

```markdown
## Description
Brief description of changes

## Type of Change
- [ ] Feature (new functionality)
- [ ] Fix (bug fix)
- [ ] Content (questions/answers update)
- [ ] Chore (maintenance, dependencies)
- [ ] Hotfix (critical production fix)

## Changes Made
- Change 1
- Change 2
- Change 3

## Questions Modified
- Added: [List question IDs]
- Updated: [List question IDs]
- Removed: [List question IDs]

## Checklist
- [ ] Code builds without errors
- [ ] All 424 pages generate successfully
- [ ] Tested locally
- [ ] Preview deployment verified
- [ ] Questions.json validated
- [ ] Version updated (if needed)
- [ ] CHANGELOG.md updated

## Screenshots (if UI changes)
[Add screenshots]

## Related Issues
Closes #[issue number]
```

---

## Migration Plan: develop → GitHub Flow

### Option 1: Quick Migration (Recommended)

```bash
# 1. Rename develop to main
git checkout develop
git branch -m develop main
git push -u origin main

# 2. Delete old develop on GitHub
git push origin --delete develop

# 3. Set main as default on GitHub
# Settings → Branches → Change default to main

# 4. Update Vercel
# Connect production to main branch
```

### Option 2: Keep develop for Transition

```bash
# 1. Create main from develop
git checkout develop
git checkout -b main
git push -u origin main

# 2. Keep develop temporarily
# Gradually migrate all work to main
# Delete develop after 1-2 weeks

# 3. Set main as default on GitHub

# 4. Update Vercel to deploy from main
```

---

## Best Practices

### Commit Messages

Follow conventional commits:

```bash
# Format
<type>: <short description>

<longer description>
<footer>

# Types
feat:     New feature
fix:      Bug fix
docs:     Documentation
style:    Formatting, no code change
refactor: Code restructure
test:     Adding tests
chore:    Maintenance
content:  Questions/answers update
```

**Examples:**

```bash
# Good
git commit -m "feat: Add dark mode toggle

- Implement dark mode using Tailwind
- Save preference to localStorage
- Add toggle button in header"

# Bad
git commit -m "fixed stuff"
git commit -m "updates"
```

---

### Pull Requests

**Good PR:**
- Clear title and description
- Links to issues
- Screenshots for UI changes
- Small, focused changes
- One feature/fix per PR

**Bad PR:**
- Huge changes (100+ files)
- Multiple unrelated features
- No description
- Breaking changes without notice

---

### Branch Hygiene

**Do:**
- ✅ Delete branches after merging
- ✅ Keep branches short-lived (< 3 days)
- ✅ Pull from main before creating new branch
- ✅ Rebase on main before merging (optional)

**Don't:**
- ❌ Keep stale branches around
- ❌ Work on main directly
- ❌ Create huge long-lived branches
- ❌ Mix multiple features in one branch

---

## Quick Reference

### Daily Workflow

```bash
# Morning: Start new work
git checkout main
git pull origin main
git checkout -b feature/my-new-feature

# Throughout day: Commit often
git add .
git commit -m "feat: Work in progress"

# End of day: Push for backup
git push -u origin feature/my-new-feature

# When done: Create PR on GitHub
# After merge: Clean up
git checkout main
git pull origin main
git branch -d feature/my-new-feature
```

---

### Common Commands

```bash
# Switch to main and update
git checkout main && git pull origin main

# Create new feature branch
git checkout -b feature/name

# Push current branch
git push -u origin $(git branch --show-current)

# Delete local branch
git branch -d branch-name

# Delete remote branch
git push origin --delete branch-name

# List all branches
git branch -a

# Clean up deleted remote branches
git fetch --prune
```

---

## Summary

### Your New Workflow

1. **Production Code:** Always on `main` branch
2. **New Work:** Create `feature/fix/content` branch from `main`
3. **Deploy Preview:** Vercel auto-deploys branch for preview
4. **Review:** Check preview, test changes
5. **Merge:** Create PR, merge to `main`
6. **Production:** Vercel auto-deploys `main` to production
7. **Clean Up:** Delete feature branch

### Benefits

✅ **Safe:** Main always deployable
✅ **Fast:** Quick deployments
✅ **Preview:** Test before production
✅ **Rollback:** Easy to revert
✅ **Professional:** Industry standard

---

**Next Steps:**
1. Read this guide
2. Choose migration option
3. Set up `main` branch
4. Configure Vercel
5. Start using new workflow

**Questions?** Review the workflow examples above.

---

**Created:** 2026-03-10
**Strategy:** GitHub Flow (simplified)
**For:** Flutter Interview Questions Website
