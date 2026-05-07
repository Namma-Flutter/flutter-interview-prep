# Contributing to Flutter Interview Questions

Thank you for your interest in contributing! This project thrives on community input — whether you're adding questions, improving answers, fixing bugs, or enhancing the UI.

## Code of Conduct

Please read and follow our [Code of Conduct](./CODE_OF_CONDUCT.md). Be respectful and constructive.

## How to Contribute

### Reporting Bugs

1. Check [existing issues](https://github.com/namma-flutter/flutter-interview-prep/issues) first
2. Open a new issue using the **Bug Report** template
3. Include steps to reproduce, expected behavior, and screenshots if relevant

### Suggesting New Questions

1. Open an issue using the **Question Request** template
2. Include the question text, suggested category, and difficulty level
3. Optionally include a draft answer

### Improving an Existing Answer

1. Open an issue using the **Answer Improvement** template, or
2. Submit a PR directly with the improved answer

### Adding a New Question via PR

See [docs/HOW_TO_ADD_A_QUESTION.md](./docs/HOW_TO_ADD_A_QUESTION.md) for the full step-by-step guide.

**Quick summary:**

1. Fork the repository
2. Create a branch: `git checkout -b add-question-<topic>`
3. Add your question to `data/questions.json` following this schema:

```json
{
  "id": <next available ID>,
  "question": "Your question here?",
  "answer": "Detailed answer with markdown formatting...",
  "categories": ["Category Name"],
  "difficulty": "Easy | Medium | Hard",
  "tags": ["relevant", "tags"],
  "hasCode": true,
  "hasLinks": false,
  "resources": []
}
```

4. Run `npm run build` to verify
5. Submit a PR to the `develop` branch

### Code Contributions

1. Fork the repository
2. Create a feature branch: `git checkout -b feature/<name>`
3. Make your changes
4. Run locally to verify: `npm run dev`
5. Build to check for errors: `npm run build`
6. Submit a PR to the `develop` branch

## Answer Style Guide

All answers should follow the [Answer Format Guide](./docs/ANSWER_FORMAT_GUIDE.md). Key points:

- Use `dart` language specifier for code blocks
- Use tables for comparison questions
- Use inline code for technical terms (e.g., `setState`, `BuildContext`)
- Keep answers between 300-600 words
- Include practical code examples
- Add links to official documentation where relevant

## PR Guidelines

- **Target branch:** `develop` (not `main`)
- **Keep PRs focused:** One feature/fix per PR
- **Conventional commits:** Use prefixes like `feat:`, `fix:`, `docs:`, `chore:`
- **Test your changes:** Run `npm run build` before submitting
- **Describe your changes:** Use the PR template and explain what and why

## Development Setup

```bash
# Clone your fork
git clone https://github.com/<your-username>/flutter-interview-prep.git
cd flutter-interview-prep

# Install dependencies
npm install

# Start dev server
npm run dev

# Lint
npm run lint

# Build (also runs sitemap generation)
npm run build
```

## Licensing

By submitting a pull request, you agree that your contributions will be licensed under the same licenses as the project:

- Code contributions: [MIT License](./LICENSE)
- Content contributions (questions/answers): [CC BY-SA 4.0](./LICENSE-CONTENT)

## Questions?

Open a [Discussion](https://github.com/namma-flutter/flutter-interview-prep/discussions) or reach out on [LinkedIn](https://www.linkedin.com/in/venkat-raman-4b99b414a/).
