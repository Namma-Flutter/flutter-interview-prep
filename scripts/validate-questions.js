#!/usr/bin/env node

/**
 * Validates data/questions.json for correctness.
 * Run: node scripts/validate-questions.js
 * Used in CI to catch broken question submissions.
 */

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, '..', 'data', 'questions.json');

let data;
try {
  const raw = fs.readFileSync(filePath, 'utf-8');
  data = JSON.parse(raw);
} catch (err) {
  console.error('FAIL: questions.json is not valid JSON');
  console.error(err.message);
  process.exit(1);
}

const errors = [];
const warnings = [];

// Check top-level structure
if (!data.questions || !Array.isArray(data.questions)) {
  errors.push('Missing or invalid "questions" array');
}
if (!data.categories || !Array.isArray(data.categories)) {
  errors.push('Missing or invalid "categories" array');
}
if (!data.metadata || typeof data.metadata !== 'object') {
  errors.push('Missing or invalid "metadata" object');
}

if (errors.length > 0) {
  errors.forEach((e) => console.error(`FAIL: ${e}`));
  process.exit(1);
}

const VALID_DIFFICULTIES = ['Easy', 'Medium', 'Hard'];
const ids = new Set();

data.questions.forEach((q, index) => {
  const prefix = `Question index ${index} (id: ${q.id})`;

  // Required fields
  if (typeof q.id !== 'number') {
    errors.push(`${prefix}: missing or invalid "id" (must be number)`);
  }
  if (!q.question || typeof q.question !== 'string') {
    errors.push(`${prefix}: missing or invalid "question" field`);
  }
  if (!Array.isArray(q.categories) || q.categories.length === 0) {
    errors.push(`${prefix}: missing or empty "categories" array`);
  }
  if (!VALID_DIFFICULTIES.includes(q.difficulty)) {
    errors.push(`${prefix}: invalid difficulty "${q.difficulty}" (must be Easy, Medium, or Hard)`);
  }
  if (!Array.isArray(q.tags)) {
    errors.push(`${prefix}: missing "tags" array`);
  }

  // Duplicate ID check (warning — some legacy duplicates may exist)
  if (ids.has(q.id)) {
    warnings.push(`${prefix}: DUPLICATE ID ${q.id}`);
  }
  ids.add(q.id);

  // Answer quality check (warn only — some questions may not have answers yet)
  if (q.answer && typeof q.answer === 'string') {
    // Check for unclosed code fences
    const fenceCount = (q.answer.match(/```/g) || []).length;
    if (fenceCount % 2 !== 0) {
      errors.push(`${prefix}: unclosed code fence (odd number of \`\`\` markers)`);
    }
  }
});

if (warnings.length > 0) {
  console.warn(`\n${warnings.length} warning(s):\n`);
  warnings.forEach((w) => console.warn(`  WARNING: ${w}`));
}

if (errors.length > 0) {
  console.error(`\nValidation FAILED with ${errors.length} error(s):\n`);
  errors.forEach((e) => console.error(`  ERROR: ${e}`));
  process.exit(1);
}

console.log(`\nValidation PASSED: ${data.questions.length} questions, ${data.categories.length} categories.`);
