# Branch Protection Setup Guide

> **For contributors:** You don't need to set this up — branch protection is already configured on the upstream repository. This guide is for maintainers or anyone deploying their own fork.

**Goal:** Prevent direct commits to `main` branch - only allow changes via Pull Requests

**Cost:** ✅ **100% FREE** for public repositories

---

## Table of Contents

1. [Is This Free or Paid?](#is-this-free-or-paid)
2. [What is Branch Protection?](#what-is-branch-protection)
3. [Implementation Plan](#implementation-plan)
4. [Step-by-Step Setup](#step-by-step-setup)
5. [Testing the Setup](#testing-the-setup)
6. [New Workflow](#new-workflow)
7. [Exceptions & Override](#exceptions--override)

---

## Is This Free or Paid?

### ✅ FREE Features (Public Repositories)

**Available on FREE GitHub plan for public repos:**

- ✅ Require pull request before merging
- ✅ Require approvals (1+ reviewers)
- ✅ Dismiss stale pull request approvals
- ✅ Require status checks to pass
- ✅ Require branches to be up to date
- ✅ Require conversation resolution
- ✅ Require signed commits
- ✅ Include administrators (follow same rules)
- ✅ Restrict who can push to matching branches
- ✅ Allow force pushes
- ✅ Allow deletions

**Your repository is PUBLIC, so all features are FREE!**

---

### 💰 Paid Features (Private Repositories Only)

**Require GitHub Pro ($4/month) or Teams ($4/user/month):**

- Protected branches in private repos
- Required reviewers in private repos
- Code owners in private repos

**You don't need these** - your repo is public!

---

## What is Branch Protection?

Branch protection rules prevent:
- ❌ Direct pushes to `main` branch
- ❌ Force pushing to `main`
- ❌ Deleting `main` branch
- ❌ Merging without review (if configured)

Branch protection enforces:
- ✅ All changes go through Pull Requests
- ✅ Code review before merging (optional)
- ✅ Tests must pass before merging (optional)
- ✅ Conversations resolved before merging (optional)

---

## Implementation Plan

### Phase 1: Basic Protection (Recommended - Start Here)

**Goal:** Require PR for all changes to `main`

**Settings:**
- ✅ Require pull request before merging
- ✅ Require 0 approvals (solo developer - you can approve your own)
- ❌ Don't require status checks yet (add later if needed)
- ⚠️ Include administrators (you follow same rules)

**Time:** 5 minutes
**Difficulty:** Easy
**Reversible:** Yes (can disable anytime)

---

### Phase 2: Add Code Review (Optional - Future)

**Goal:** Require someone to review before merging

**Settings:**
- ✅ Require pull request before merging
- ✅ Require 1 approval
- ✅ Dismiss stale approvals when new commits pushed

**When to use:**
- If you add collaborators
- If you want extra safety
- If working in a team

**For solo developer:** Not needed (you can review your own PRs)

---

### Phase 3: Add CI/CD Checks (Optional - Advanced)

**Goal:** Require tests/builds to pass before merging

**Settings:**
- ✅ Require status checks to pass
- ✅ Select checks: "Vercel deployment", "Build", "Tests"

**When to use:**
- When you have automated tests
- When you set up GitHub Actions
- When you want extra safety

**For now:** Skip this (add later when needed)

---

## Step-by-Step Setup

### Step 1: Access Branch Protection Settings

1. **Go to your GitHub repository:**
   ```
   https://github.com/namma-flutter/flutter-interview-prep
   ```

2. **Click "Settings" tab** (top navigation)

3. **Click "Branches"** (left sidebar)

4. **Scroll to "Branch protection rules"**

5. **Click "Add branch protection rule"** button

---

### Step 2: Configure Protection Rule

**Branch name pattern:**
```
main
```
Type exactly: `main`

---

### Step 3: Enable Required Settings (Basic Setup)

**Check these boxes:**

#### ✅ Require a pull request before merging

This is the main setting that prevents direct commits.

**Sub-options under this:**
- ✅ **Require approvals:** Set to `0` (solo developer)
  - You can merge your own PRs without waiting
  - Change to `1` later if you add collaborators

- ✅ **Dismiss stale pull request approvals when new commits are pushed**
  - Good practice: re-review after changes

- ❌ **Require review from Code Owners**
  - Not needed for solo developer
  - Requires CODEOWNERS file

---

#### ✅ Require status checks to pass before merging (Optional)

**For now:** Leave UNCHECKED (add later when you have CI/CD)

**Future:** When you set up GitHub Actions, come back and:
- Check this box
- Select required checks (like "build", "test")

---

#### ✅ Require conversation resolution before merging (Optional)

**Recommended:** Check this

**What it does:**
- If you leave comments on PR, must resolve them before merge
- Good for tracking TODOs and issues

---

#### ✅ Require signed commits (Optional)

**For now:** Leave UNCHECKED

**What it does:**
- Requires GPG-signed commits
- Good for security, but extra setup

---

#### ⚠️ Include administrators

**Recommended:** Check this

**What it does:**
- YOU must also follow these rules
- Can't bypass by pushing directly
- Good discipline even for solo developer

**Override:**
- Repository admins can still temporarily disable protection if needed
- Settings → Branches → Delete rule

---

#### ❌ Allow force pushes

**Recommended:** Leave UNCHECKED

**Why:**
- Force pushing can rewrite history
- Dangerous for production branch
- Keep disabled for safety

---

#### ❌ Allow deletions

**Recommended:** Leave UNCHECKED

**Why:**
- Prevents accidental deletion of `main` branch
- Very important safety measure

---

### Step 4: Save Protection Rule

1. **Scroll to bottom**

2. **Click "Create"** button

3. **✅ Done!** Main branch is now protected

---

## Testing the Setup

### Test 1: Try Direct Push (Should Fail)

```bash
# This should be BLOCKED now
git checkout main
echo "test" >> TEST.txt
git add TEST.txt
git commit -m "test: Direct commit"
git push origin main
```

**Expected result:**
```
! [remote rejected] main -> main (protected branch hook declined)
error: failed to push some refs to 'github.com/venkat9507/...'
```

✅ **Success!** Direct push blocked.

---

### Test 2: Create PR (Should Work)

```bash
# 1. Create feature branch
git checkout main
git checkout -b feature/test-protection

# 2. Make changes
echo "# Test Branch Protection" > BRANCH_PROTECTION_TEST.md
git add BRANCH_PROTECTION_TEST.md
git commit -m "test: Verify branch protection works"

# 3. Push feature branch (allowed)
git push -u origin feature/test-protection

# 4. Create PR on GitHub
# Go to: https://github.com/namma-flutter/flutter-interview-prep/pulls
# Click "New pull request"
# Base: main ← Compare: feature/test-protection
# Click "Create pull request"

# 5. Merge PR on GitHub
# Click "Merge pull request"
# Click "Confirm merge"

# 6. Pull changes locally
git checkout main
git pull origin main

# 7. Delete feature branch
git branch -d feature/test-protection
git push origin --delete feature/test-protection
```

✅ **Success!** PR workflow works.

---

## New Workflow (After Protection)

### ❌ Old Workflow (Before Protection)

```bash
git checkout main
# Make changes
git add .
git commit -m "changes"
git push origin main  ← Direct push to main
```

**Problems:**
- No review
- No preview
- Mistakes go straight to production
- Can't easily rollback

---

### ✅ New Workflow (After Protection)

```bash
# 1. Start from main
git checkout main
git pull origin main

# 2. Create feature branch
git checkout -b feature/add-new-questions

# 3. Make changes
# Edit files...

# 4. Commit to feature branch
git add .
git commit -m "content: Add 10 new questions"

# 5. Push feature branch
git push -u origin feature/add-new-questions

# 6. Create Pull Request on GitHub
# - Review changes in PR
# - Check Vercel preview deployment
# - Add description
# - Request review (if collaborators)

# 7. Merge PR on GitHub (not command line)
# Click "Merge pull request" button

# 8. Pull merged changes
git checkout main
git pull origin main

# 9. Delete feature branch
git branch -d feature/add-new-questions
```

**Benefits:**
- ✅ Code review opportunity
- ✅ Vercel preview deployment
- ✅ Can test before production
- ✅ Clean commit history
- ✅ Easy to rollback

---

## Exceptions & Override

### When You Need to Override (Rare)

**Scenarios:**
- Emergency hotfix needed immediately
- Branch protection misconfigured
- Need to fix broken main branch

**How to temporarily override:**

1. **Disable protection (not recommended):**
   - Settings → Branches → Branch protection rules
   - Click "Edit" on main rule
   - Click "Delete rule" at bottom
   - Make your changes
   - Re-enable protection

2. **Better: Use hotfix branch with fast merge:**
   ```bash
   # Create hotfix branch
   git checkout -b hotfix/critical-issue

   # Fix the issue
   git add .
   git commit -m "hotfix: Fix critical issue"
   git push -u origin hotfix/critical-issue

   # Create PR and merge immediately
   # (No need to wait for review in emergency)
   ```

---

## Recommended Settings Summary

### For Solo Developer (You)

```
✅ Require pull request before merging
   ├─ Require approvals: 0 (you can merge your own)
   └─ Dismiss stale approvals: Yes

✅ Require conversation resolution: Yes

✅ Include administrators: Yes (you follow same rules)

❌ Require status checks: No (add later with CI/CD)
❌ Require signed commits: No (add if needed)
❌ Allow force pushes: No
❌ Allow deletions: No
```

**Time to setup:** 5 minutes
**Cost:** FREE
**Reversible:** Yes

---

### For Team (Future, if you add collaborators)

```
✅ Require pull request before merging
   ├─ Require approvals: 1-2 (need team review)
   └─ Dismiss stale approvals: Yes

✅ Require status checks to pass: Yes
   └─ Select: Build, Test, Lint

✅ Require conversation resolution: Yes

✅ Include administrators: Yes

❌ Allow force pushes: No
❌ Allow deletions: No
```

---

## Quick Reference

### Creating a PR (After Protection Enabled)

```bash
# Command line
git checkout -b feature/my-changes
git add .
git commit -m "feat: My changes"
git push -u origin feature/my-changes

# Then on GitHub:
# 1. Go to Pull Requests tab
# 2. Click "New pull request"
# 3. Base: main ← Compare: feature/my-changes
# 4. Click "Create pull request"
# 5. Add description
# 6. Click "Merge pull request" when ready
```

### Merging a PR

**On GitHub (recommended):**
1. Review changes in PR
2. Check Vercel preview
3. Click "Merge pull request"
4. Choose merge strategy:
   - **Create merge commit** (default, recommended)
   - Squash and merge (cleaner history)
   - Rebase and merge (linear history)
5. Confirm merge
6. Delete feature branch (optional)

**Locally (after PR merged on GitHub):**
```bash
git checkout main
git pull origin main
git branch -d feature/my-changes  # Delete local branch
```

---

## Benefits of Branch Protection

### Before Protection
- ❌ Mistakes go straight to production
- ❌ No code review
- ❌ No preview deployment
- ❌ Hard to track what changed
- ❌ No discussion on changes

### After Protection
- ✅ All changes reviewed in PR
- ✅ Vercel preview for every branch
- ✅ Can test before merging
- ✅ Clear history of what changed
- ✅ Discussion and comments on PRs
- ✅ CI/CD checks run before merge (if configured)
- ✅ Professional workflow
- ✅ Easy to rollback bad changes

---

## Common Questions

### Q: Can I still make changes alone?
**A:** Yes! You create a PR, review it yourself, and merge it. Same workflow, just safer.

### Q: Do I need someone else to approve?
**A:** No, set "Required approvals" to 0 for solo developer.

### Q: What if I need to push urgently?
**A:** Create a hotfix branch, push, create PR, and merge immediately. Takes 1-2 minutes.

### Q: Can I disable this later?
**A:** Yes, go to Settings → Branches → Delete the rule.

### Q: Does this cost money?
**A:** No, 100% FREE for public repositories.

### Q: Will this slow me down?
**A:** Slightly (2 extra minutes per change), but benefits outweigh the small time cost.

### Q: What about Vercel?
**A:** Works perfectly! Feature branches get preview URLs, main gets production.

---

## Next Steps

1. **Set up branch protection** (follow Step-by-Step Setup above)
2. **Test with a feature branch** (follow Testing section)
3. **Update your workflow** (use new PR-based workflow)
4. **Document for team** (if you add collaborators later)

---

## Troubleshooting

### Issue: Can't push to main

**Error:**
```
! [remote rejected] main -> main (protected branch hook declined)
```

**Solution:** This is CORRECT! Create a feature branch instead.

```bash
git checkout -b feature/my-changes
git push -u origin feature/my-changes
# Then create PR on GitHub
```

---

### Issue: Can't merge PR without approval

**Cause:** "Required approvals" set to 1+

**Solution:**
- Go to Settings → Branches → Edit rule
- Change "Required approvals" to 0
- Solo developers don't need approvals

---

### Issue: Need to make emergency fix

**Solution:** Use hotfix branch

```bash
git checkout -b hotfix/emergency
# Make fix
git push -u origin hotfix/emergency
# Create PR and merge immediately on GitHub
```

---

## Implementation Checklist

### Setup Phase
- [ ] Go to GitHub Settings → Branches
- [ ] Click "Add branch protection rule"
- [ ] Enter branch name: `main`
- [ ] Check "Require pull request before merging"
- [ ] Set "Required approvals" to 0
- [ ] Check "Include administrators"
- [ ] Uncheck "Allow force pushes"
- [ ] Uncheck "Allow deletions"
- [ ] Click "Create"

### Testing Phase
- [ ] Try direct push to main (should fail)
- [ ] Create feature branch
- [ ] Push feature branch (should succeed)
- [ ] Create PR on GitHub
- [ ] Merge PR
- [ ] Verify main updated
- [ ] Delete feature branch

### Documentation Phase
- [ ] Update team/collaborators (if any)
- [ ] Document new workflow
- [ ] Update CONTRIBUTING.md (if exists)

---

**Created:** 2026-03-10
**Cost:** FREE for public repositories
**Setup Time:** 5-10 minutes
**Recommended:** Yes, even for solo developers
