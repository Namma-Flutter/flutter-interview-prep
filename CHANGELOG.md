# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

### Added
- Added Q465-Q468: DevTools memory leak detection, frame rate guide, jank detection & prevention, precacheImage vs CachedNetworkImage
- Added Important category to Q170 (WillPopScope), Q334 (NetworkImage vs Image.network), Q340 (LayoutBuilder)
- Added Q462-Q464: Battery drain debugging guide, Network Inspector tools, Flutter Add-to-App in native Android (step-by-step)
- Added 11 new questions (Q450-Q460) covering MQTT vs WebSocket, TDD vs DDD, Ephemeral vs App State, dependencies vs dev_dependencies, Dart parameters, async vs async*, first build performance, main() vs runApp(), Adaptive vs Responsive design, Runes, and Symbol
- Added Q449: INNER JOIN vs LEFT JOIN in SQLite/Flutter (Database & Storage, Important)
- Added Q441: Reverse Engineering in Flutter — what it is, how to do it, and how to protect against it (Security, Important)
- Search now supports question number lookup (e.g. typing "156" includes Q156 in results)
- Added 10 new questions across multiple categories (Q427-436)
- Added 2 questions to Important category (Dart class modifiers, IBM Maximo integration)
- Added 3 questions about BLOC widgets and StatefulWidget lifecycle to State Management
- Added 3 questions about widget lifecycle to Widgets & UI
- Added Q437: Abstract Class vs Concrete Class and Abstract Method vs Concrete Method (OOP Concepts, Important)
- Added Q438: Dart & Flutter Control Flow and Conditional Rendering Techniques (Dart Basics, Flutter Basics, Important) — 13 concepts including If-Else, Switch, Loops, Ternary, Collection If/For, Spread, Switch Expression, ??, ?., break/continue
- Added Important category to Q2 (final vs const) and Q3 (var vs dynamic)

### Changed
- Enhanced Q435 with abstract vs concrete method support comparison for each class modifier
- Enhanced Q430 with comprehensive Riverpod 3.0 production guide
- Enhanced Q5 (OOP Concepts) with abstract class extends vs implements rules
- Enhanced Q246 (Performance) with lazy loading and infinite scroll pattern for ListView.builder
- Enhanced Q271 (final vs get) with initialization timing section — final, get, late final
- Updated Q277 to cover all three Flutter trees: Widget Tree, Element Tree, Render Object Tree
- Total questions increased from 426 to 438

## [2.3.0] - 2026-03-12

### Changed
- Simplified Vercel deployment configuration (removed redundant ignoreCommand, using git.deploymentEnabled)
- Updated Vercel deployment documentation

### Removed
- Deleted 10 one-time migration scripts (~503KB, 18,343 lines)
- Deleted temporary troubleshooting files (5 files)

### Fixed
- Vercel production deployment was pointing to `develop` instead of `main` branch

## [2.2.0] - 2026-03-12

### Added
- Added Q426: Android Fastlane automation guide

### Changed
- Enhanced Q425 (iOS Fastlane) with complete production-ready content
- Total questions: 425 → 426

## [2.1.0] - 2026-03-12

### Added
- Added new "Automation" category (24th category)
- Added Q425: iOS Fastlane automation guide
- Added Vercel deployment optimization (build skip for develop branch)

### Changed
- Total questions: 424 → 425
- Reduced Vercel build consumption by ~50%

## [2.0.0] - 2026-03-12

### Added
- Added 20 new DSA questions (Q405-Q424) across 3 phases:
  - Phase 1 (Q405-414): Foundation algorithms (palindrome, fibonacci, two sum, etc.)
  - Phase 2 (Q415-419): Sorting & searching (bubble sort, binary search, quick sort, etc.)
  - Phase 3 (Q420-424): Data structures (stack, queue, hash map, linked list, binary tree)
- Added "DSA" category tag to 4 existing questions

### Changed
- Total questions: 404 → 424 (+20 questions)
- DSA category expanded from 4 to 24 questions
- Fixed 57 broken URLs across 33 questions

## [1.2.0] - 2026-03-10

### Added
- Multiple categories support — questions can now belong to more than one category
- New "Important" category with 29 essential interview questions
- Added Q364: String interpolation vs elvis operator vs force unwrap vs late init
- Category utility functions in `src/lib/categoryUtils.ts`

### Changed
- Migrated from single `develop` branch to GitHub Flow (main + feature branches)
- Migrated all 372 questions from single category to categories array
- Moved documentation files to `docs/` folder

### Removed
- Deleted all one-time migration scripts and temporary files (~82KB)

## [1.1.0] - 2026-03-02

### Added
- Added 6 new questions (Q358-363): Flexible vs Expanded, Responsive design, Clean Architecture, App crashes, Polymorphism, Stateful widget lifecycle
- Version number display in website footer

### Changed
- Total questions: 366 → 372
- Updated contact section with community contribution message

### Removed
- Temporarily disabled Buy Me a Coffee feature

## [1.0.0] - 2026-02-27

### Added
- Initial release with 366 Flutter and Dart interview questions across 19 categories
- Search, filtering, pagination, and category pages
- Individual question detail pages with markdown rendering and syntax highlighting
- SEO optimization (meta tags, Open Graph, JSON-LD, sitemap)
- Google AdSense integration (header, in-content, sidebar ads)
- Static site generation with Next.js 15+ App Router

[Unreleased]: https://github.com/namma-flutter/flutter-interview-prep/compare/v2.3.0...HEAD
[2.3.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v2.2.0...v2.3.0
[2.2.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v2.1.0...v2.2.0
[2.1.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v2.0.0...v2.1.0
[2.0.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v1.2.0...v2.0.0
[1.2.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/namma-flutter/flutter-interview-prep/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/namma-flutter/flutter-interview-prep/releases/tag/v1.0.0
