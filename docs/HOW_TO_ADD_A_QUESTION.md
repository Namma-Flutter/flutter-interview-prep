# How to Add a New Interview Question

This guide walks you through adding a new question to the project.

## Step 1: Find the Next Available ID

Open `data/questions.json` and look at the last question's `id`. Your new question should use the next number.

## Step 2: Add the Question

Add a new entry to the `questions` array in `data/questions.json`:

```json
{
  "id": 469,
  "question": "What is the difference between X and Y in Flutter?",
  "answer": "Your detailed answer here using markdown...",
  "categories": ["Flutter Basics"],
  "difficulty": "Medium",
  "tags": ["flutter", "widgets"],
  "hasCode": true,
  "hasLinks": false,
  "resources": []
}
```

### Field Reference

| Field | Type | Required | Description |
|-------|------|----------|-------------|
| `id` | number | Yes | Unique sequential ID |
| `question` | string | Yes | The interview question |
| `answer` | string | Yes | Detailed markdown answer (see format guide) |
| `categories` | string[] | Yes | One or more category names |
| `difficulty` | string | Yes | `"Easy"`, `"Medium"`, or `"Hard"` |
| `tags` | string[] | Yes | Lowercase keyword tags |
| `hasCode` | boolean | Yes | Whether the answer contains code blocks |
| `hasLinks` | boolean | Yes | Whether the answer contains external links |
| `resources` | array | Yes | External links (can be empty `[]`) |

### Available Categories

Dart Basics, Flutter Basics, State Management, Architecture Patterns, Widgets & UI, Navigation & Routing, APIs & Networking, Database & Storage, Testing, Performance & Optimization, Native Integration, Tools & DevOps, Security, General, Important

## Step 3: Write the Answer

Follow the [Answer Format Guide](./ANSWER_FORMAT_GUIDE.md). Key rules:

- Always specify language for code blocks: ` ```dart `
- Use tables for comparison questions
- Use inline code for technical terms: `` `setState()` ``
- Keep answers between 300-600 words
- Include practical code examples

## Step 4: Verify

```bash
# Validate the JSON
node scripts/validate-questions.js

# Build to verify everything works
npm run build
```

## Step 5: Submit

1. Create a branch: `git checkout -b add-question-<topic>`
2. Commit: `git commit -m "feat: add Q<id> - <brief description>"`
3. Push and open a PR targeting the `develop` branch

## Tips

- Check if a similar question already exists before adding
- Use real-world examples that developers would encounter in actual projects
- If your question compares two concepts, always use a comparison table
- Include "Common Mistakes" or "Best Practices" sections where relevant
