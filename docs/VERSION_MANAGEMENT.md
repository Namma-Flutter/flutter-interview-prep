# Version Management & Changelog Guide

**CRITICAL:** This workflow MUST be followed before every git commit to maintain proper version control and changelog documentation.

---

## Quick Reference

**Before every git commit, follow this order:**

1. ✅ **Update CHANGELOG.md** with your changes
2. ✅ **Update version numbers** (if releasing)
3. ✅ **Commit to GitHub**

**Never skip these steps!**

---

## Semantic Versioning (semver.org)

We follow Semantic Versioning 2.0.0: `MAJOR.MINOR.PATCH`

### Version Format: `X.Y.Z`

- **MAJOR (X)**: Breaking changes, major redesign
  - Example: 1.0.0 → 2.0.0 (URL structure changes, removed features)

- **MINOR (Y)**: New features, backward-compatible
  - Example: 1.0.0 → 1.1.0 (added new questions, new pages)

- **PATCH (Z)**: Bug fixes, minor improvements
  - Example: 1.1.0 → 1.1.1 (fixed typos, corrected answers)

### Current Version: `1.1.0`

---

## File Locations

### Files That Store Version:

1. **`/CHANGELOG.md`** - Human-readable version history
2. **`/package.json`** - Line 3: `"version": "1.1.0"`
3. **`/data/questions.json`** - Metadata section: `"version": "1.1.0"`
4. **`/src/lib/version.ts`** - Exported constants (create if doesn't exist)

---

## Workflow: Before Every Git Commit

### Step 1: Update CHANGELOG.md

**Location:** `/CHANGELOG.md` (project root)

#### Add to [Unreleased] Section

When making ANY changes, add them to the `[Unreleased]` section at the top:

```markdown
## [Unreleased]

### Added
- New feature or functionality you added

### Changed
- Modifications to existing features

### Fixed
- Bug fixes

### Removed
- Features or code removed
```

**Categories (use as needed):**
- **Added**: New features
- **Changed**: Changes to existing functionality
- **Deprecated**: Soon-to-be removed features
- **Removed**: Removed features
- **Fixed**: Bug fixes
- **Security**: Security vulnerability fixes

**Example:**
```markdown
## [Unreleased]

### Added
- 3 new questions on state management (IDs 373-375)

### Changed
- Improved search performance with debouncing

### Fixed
- Mobile menu not closing after navigation (#15)
```

---

### Step 2: Update Version (Only When Releasing)

**When to bump version:**
- **Don't bump** for every commit during development
- **Do bump** when releasing a new version to production

#### A. Decide Version Bump

Ask yourself:
- Did I break anything? → **MAJOR** bump (1.x.x → 2.0.0)
- Did I add new features? → **MINOR** bump (1.1.x → 1.2.0)
- Did I only fix bugs? → **PATCH** bump (1.1.0 → 1.1.1)

#### B. Update All Version References

**Update these 4 locations:**

1. **CHANGELOG.md** - Move [Unreleased] to new version:
   ```markdown
   ## [Unreleased]

   ## [1.2.0] - 2026-03-15

   ### Added
   - Features from unreleased section...
   ```

2. **package.json** - Line 3:
   ```json
   "version": "1.2.0"
   ```

3. **data/questions.json** - Metadata section:
   ```json
   "metadata": {
     "totalQuestions": 375,
     "lastUpdated": "2026-03-15T00:00:00.000Z",
     "version": "1.2.0"
   }
   ```

4. **src/lib/version.ts** (create if doesn't exist):
   ```typescript
   export const APP_VERSION = '1.2.0';
   export const APP_VERSION_DATE = '2026-03-15';
   ```

---

### Step 3: Commit to GitHub

#### Commit Message Format

**For regular commits (no version bump):**
```bash
git add .
git commit -m "Add 3 new state management questions

- Added questions 373-375 with comprehensive answers
- Updated category counts
- Fixed formatting in question 150

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

**For version release commits:**
```bash
git add CHANGELOG.md package.json data/questions.json src/lib/version.ts
git commit -m "Release v1.2.0

- Added 10 new questions
- Improved UI performance
- Fixed mobile navigation bug

See CHANGELOG.md for full details

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

#### Create Git Tag (Version Releases Only)

```bash
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin develop
git push origin v1.2.0
```

---

## Complete Example Workflow

### Scenario: Adding New Questions (No Version Bump)

```bash
# 1. Make changes (add questions, fix bugs, etc.)
# 2. Update CHANGELOG.md

# Add to [Unreleased] section:
## [Unreleased]

### Added
- 5 new questions on Flutter animations (IDs 373-377)

### Fixed
- Corrected answer formatting in question 125

# 3. Commit (no version bump needed)
git add data/questions.json CHANGELOG.md
git commit -m "Add 5 new animation questions and fix formatting

- Questions 373-377 cover Flutter animations
- Fixed markdown formatting in Q125

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

# 4. Push
git push origin develop
```

---

### Scenario: Releasing New Version

```bash
# 1. All changes already in CHANGELOG [Unreleased]
# 2. Decide version: 1.1.0 → 1.2.0 (new features = MINOR bump)

# 3. Update CHANGELOG.md
## [Unreleased]

## [1.2.0] - 2026-03-15

### Added
- 15 new questions across multiple categories
- Search performance improvements
- Mobile navigation enhancements

### Fixed
- Scrollbar visibility issues
- Mobile menu behavior

# 4. Update package.json
"version": "1.2.0"

# 5. Update data/questions.json metadata
"version": "1.2.0",
"lastUpdated": "2026-03-15T00:00:00.000Z"

# 6. Update/create src/lib/version.ts
export const APP_VERSION = '1.2.0';
export const APP_VERSION_DATE = '2026-03-15';

# 7. Commit version bump
git add CHANGELOG.md package.json data/questions.json src/lib/version.ts
git commit -m "Release v1.2.0

Major updates:
- 15 new questions
- Performance improvements
- Mobile UX enhancements

See CHANGELOG.md for full changelog

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"

# 8. Create and push tag
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin develop
git push origin v1.2.0

# 9. Optional: Create GitHub Release with changelog content
```

---

## CHANGELOG.md Format

### Full Template

```markdown
# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Items to be released in next version

## [1.2.0] - 2026-03-15

### Added
- 15 new interview questions (IDs 373-387)
- Search debouncing for better performance
- Mobile gesture navigation

### Changed
- Updated scrollbar styling for better visibility
- Improved mobile menu transitions

### Fixed
- Mobile menu not closing after link click
- Search input focus on mobile
- Category filter state persistence

## [1.1.0] - 2026-03-02

### Added
- 6 new comprehensive interview questions (IDs 358-363)
  - Flexible vs Expanded widgets
  - Responsive application design
  - Clean Architecture
  - App crash handling
  - Polymorphism in Flutter/Dart
  - Stateful widget lifecycle
- LOCAL_TESTING_GUIDE.md for development setup

### Changed
- Updated contact section with community contribution message
- Improved scrollbar styling with darker grey
- Updated total questions count from 366 to 372

### Removed
- Temporarily disabled Buy Me a Coffee feature

## [1.0.0] - 2026-02-27

### Added
- Initial release with 366 Flutter and Dart interview questions
- 19 categories covering all Flutter/Dart topics
- Search and filter functionality
- Responsive design
- SEO optimization
- Google AdSense integration

[Unreleased]: https://github.com/namma-flutter/flutter-interview-prep/compare/v1.2.0...HEAD
[1.2.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/namma-flutter/flutter-interview-prep/releases/tag/v1.0.0
```

---

## Writing Good Changelog Entries

### ✅ Good Examples

```markdown
### Added
- Search functionality with real-time filtering and debouncing
- 10 new questions on Flutter state management (GetX, Riverpod)
- Mobile-responsive navigation menu with smooth transitions

### Fixed
- Scrollbar not visible on light backgrounds (#8)
- Mobile menu stays open after navigation (#12)
- Search input loses focus on Android keyboards (#15)
```

### ❌ Bad Examples

```markdown
### Added
- Stuff
- Things
- Made changes

### Fixed
- Fixed bug
- Updated code
```

### Guidelines

- **Be specific**: What exactly was added/changed/fixed?
- **Use present tense**: "Add" not "Added", "Fix" not "Fixed"
- **Group related items**: All mobile fixes together
- **Reference issues**: Include GitHub issue numbers (#8)
- **Explain impact**: Why does this matter to users?

---

## Common Mistakes to Avoid

### ❌ Committing Without Updating CHANGELOG

**Wrong:**
```bash
# Made changes
git add .
git commit -m "Added questions"
git push
```

**Right:**
```bash
# Made changes
# 1. Update CHANGELOG.md first
# 2. Then commit
git add .
git commit -m "Add 5 new questions..."
git push
```

---

### ❌ Bumping Version Without Updating All Files

**Wrong:**
```bash
# Only updated package.json
git commit -m "Bump to 1.2.0"
```

**Right:**
```bash
# Updated all 4 files:
# - CHANGELOG.md
# - package.json
# - data/questions.json
# - src/lib/version.ts
git commit -m "Release v1.2.0"
```

---

### ❌ Skipping Git Tags for Releases

**Wrong:**
```bash
git commit -m "Release v1.2.0"
git push
# No tag created
```

**Right:**
```bash
git commit -m "Release v1.2.0"
git tag -a v1.2.0 -m "Release version 1.2.0"
git push origin develop
git push origin v1.2.0
```

---

## Pre-Commit Checklist

Before running `git commit`, check:

- [ ] Updated CHANGELOG.md with all changes
- [ ] Changes added to correct category (Added/Changed/Fixed)
- [ ] If releasing: Version bumped in all 4 locations
- [ ] If releasing: Created git tag
- [ ] Commit message is descriptive
- [ ] Code builds successfully (`npm run build`)
- [ ] No console errors

---

## Version History Quick Reference

| Version | Date | Highlights |
|---------|------|------------|
| 1.1.0 | 2026-03-02 | +6 questions, UI improvements |
| 1.0.0 | 2026-02-27 | Initial release, 366 questions |

---

## FAQ

**Q: Do I need to bump version for every commit?**
A: No. Only bump version when releasing to production.

**Q: What if I forget to update CHANGELOG.md?**
A: Never commit without updating it. Go back, update CHANGELOG, amend commit.

**Q: Can I skip creating git tags?**
A: No. Git tags are essential for tracking releases and enabling rollbacks.

**Q: What if versions get out of sync?**
A: Always update all 4 files together in one commit.

**Q: Should I use dates in CHANGELOG?**
A: Yes. Format: `[1.2.0] - 2026-03-15` (YYYY-MM-DD)

---

## Tools & Resources

### Keep a Changelog
https://keepachangelog.com/

### Semantic Versioning
https://semver.org/

### Conventional Commits
https://www.conventionalcommits.org/

### GitHub Releases
https://docs.github.com/en/repositories/releasing-projects-on-github

---

**Last Updated:** 2026-03-03
**Document Version:** 1.0
**Maintained By:** Project Team

**Remember:** The changelog is for humans, not machines. Write clear, helpful entries that explain *why* changes were made, not just *what* changed.
