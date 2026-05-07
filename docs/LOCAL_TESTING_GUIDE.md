# Local Testing Guide - Flutter Interview Questions

Complete guide to run and test the Flutter Interview Questions website on your local machine.

---

## 📋 Prerequisites

Before you start, make sure you have installed:

- **Node.js** (v18 or higher) - [Download here](https://nodejs.org/)
- **npm** or **yarn** package manager
- A code editor (VS Code recommended)

### Verify Installation

```bash
node --version    # Should show v18.x or higher
npm --version     # Should show 8.x or higher
```

---

## 🚀 Quick Start (3 Steps)

### 1. Navigate to Project Directory

```bash
cd flutter-interview-questions
```

### 2. Install Dependencies

**First time only** - Install all required packages:

```bash
npm install
```

This will install:
- Next.js 15+
- React 18+
- Tailwind CSS
- TypeScript
- All other dependencies from `package.json`

### 3. Start Development Server

```bash
npm run dev
```

**Expected Output:**
```
▲ Next.js 15.x
- Local:        http://localhost:3000
- Network:      http://192.168.x.x:3000

✓ Ready in 2.5s
```

### 4. Open in Browser

Open your browser and visit:
```
http://localhost:3000
```

---

## 🧪 Testing Your Changes

### Test Home Page
- **URL:** `http://localhost:3000/`
- **Check:**
  - ✅ 372+ questions displayed
  - ✅ Search bar works
  - ✅ Category filters work
  - ✅ Pagination works
  - ✅ No "Buy Me a Coffee" buttons visible

### Test Individual Question Page
- **URL:** `http://localhost:3000/questions/358/`
- **Check:**
  - ✅ Question displays: "What is the difference between Flexible and Expanded?"
  - ✅ Answer renders with proper formatting
  - ✅ Code blocks have syntax highlighting
  - ✅ Tables render properly
  - ✅ No "Buy Me a Coffee" box at bottom

### Test New Questions (358-363)
Test the 6 questions you just added:

1. **Question 358:** http://localhost:3000/questions/358/
   - Flexible vs Expanded

2. **Question 359:** http://localhost:3000/questions/359/
   - Responsive application

3. **Question 360:** http://localhost:3000/questions/360/
   - Clean Architecture

4. **Question 361:** http://localhost:3000/questions/361/
   - Handle app crashes

5. **Question 362:** http://localhost:3000/questions/362/
   - Polymorphism in Flutter

6. **Question 363:** http://localhost:3000/questions/363/
   - Lifecycle of stateful widgets

### Test Navigation
- ✅ Click "All Questions" - should load home page
- ✅ Click "Categories" - should show category list
- ✅ Click "About" - should show about page
- ✅ **Verify:** No "Buy Me a Coffee" button in navigation bar

### Test Category Pages
- **URL:** `http://localhost:3000/categories/`
- **Check:**
  - ✅ All 19 categories listed
  - ✅ Updated counts (Widgets & UI: 40, Architecture: 6, etc.)

### Test Search Functionality
1. Search for "Flexible"
   - Should find question #358
2. Search for "Clean Architecture"
   - Should find question #360
3. Search for "crash"
   - Should find question #361

---

## 🔧 Common Commands

### Development Server
```bash
npm run dev          # Start development server (hot reload enabled)
```

### Build for Production
```bash
npm run build        # Build static site (tests if everything compiles)
```

This will:
- Generate static HTML for all 372 questions
- Optimize images and assets
- Check for TypeScript errors
- Verify all pages build successfully

**Expected Output:**
```
Route (app)                                Size     First Load JS
┌ ○ /                                      137 kB         200 kB
├ ○ /about                                 8.5 kB         71 kB
├ ○ /questions/[id]                        12 kB          75 kB
├   ├ /questions/1
├   ├ /questions/2
...
├   └ /questions/363
└ ○ /categories/[slug]                     10 kB          73 kB

○  (Static)  prerendered as static content

✓ Compiled successfully
```

### Preview Production Build
```bash
npm run build        # First build
npm run start        # Then serve production build locally
```

### Clean Build Cache (if issues occur)
```bash
rm -rf .next node_modules
npm install
npm run dev
```

---

## 🐛 Troubleshooting

### Issue: Port 3000 already in use

**Error:**
```
Error: listen EADDRINUSE: address already in use :::3000
```

**Solution 1:** Kill the process using port 3000
```bash
lsof -ti:3000 | xargs kill -9
```

**Solution 2:** Use a different port
```bash
PORT=3001 npm run dev
```

Then visit `http://localhost:3001`

---

### Issue: Module not found errors

**Error:**
```
Module not found: Can't resolve '@/components/...'
```

**Solution:** Reinstall dependencies
```bash
rm -rf node_modules package-lock.json
npm install
npm run dev
```

---

### Issue: Changes not reflecting

**Solution:** Hard refresh browser
- **Mac:** `Cmd + Shift + R`
- **Windows/Linux:** `Ctrl + Shift + R`

Or restart dev server:
```bash
# Press Ctrl+C to stop server
npm run dev  # Restart
```

---

### Issue: TypeScript errors

**Solution:** Check for type errors
```bash
npx tsc --noEmit
```

This will show any TypeScript errors without building.

---

### Issue: Build fails with "questions.json" errors

**Check:**
1. Verify file exists: `./data/questions.json`
2. Verify JSON is valid:
```bash
cat data/questions.json | jq '.' > /dev/null && echo "Valid JSON" || echo "Invalid JSON"
```

---

## ✅ Testing Checklist

Before deploying, verify:

### Visual Tests
- [ ] Home page loads without errors
- [ ] All 372 questions are listed
- [ ] Search functionality works
- [ ] Category filters work
- [ ] Question pages render properly
- [ ] Code blocks have syntax highlighting (dark theme)
- [ ] Tables render with proper styling
- [ ] Mobile responsive (test on 375px width)
- [ ] No "Buy Me a Coffee" elements visible anywhere

### Question Content Tests (New Questions 358-363)
- [ ] Question 358: Flexible vs Expanded answer displays
- [ ] Question 359: Responsive answer displays
- [ ] Question 360: Clean Architecture answer displays
- [ ] Question 361: App crashes answer displays
- [ ] Question 362: Polymorphism answer displays
- [ ] Question 363: Lifecycle answer displays

### Category Count Tests
- [ ] Widgets & UI: 40 questions (was 38, +2)
- [ ] Architecture: 6 questions (was 5, +1)
- [ ] OOP Concepts: 6 questions (was 5, +1)
- [ ] Monitoring & Analytics: 5 questions (was 4, +1)
- [ ] Flutter Basics: 148 questions (was 147, +1)

### Navigation Tests
- [ ] Header navigation works (All Questions, Categories, About)
- [ ] Mobile menu works (hamburger icon)
- [ ] Question pagination works
- [ ] Previous/Next question navigation works
- [ ] Breadcrumb navigation works on question pages

### Performance Tests
- [ ] Page loads in < 3 seconds
- [ ] No console errors in browser DevTools (F12)
- [ ] Images load properly
- [ ] No 404 errors in Network tab

---

## 📱 Mobile Testing

### Using Browser DevTools
1. Open browser DevTools (F12)
2. Click "Toggle Device Toolbar" icon (or Ctrl+Shift+M)
3. Test these viewports:
   - **Mobile:** 375px (iPhone SE)
   - **Tablet:** 768px (iPad)
   - **Desktop:** 1280px (Laptop)

### Check:
- ✅ Navigation collapses to hamburger menu on mobile
- ✅ Tables scroll horizontally on mobile
- ✅ Code blocks scroll properly
- ✅ Text is readable (not too small)
- ✅ Buttons are touch-friendly (min 44x44px)

---

## 🚢 Ready to Deploy?

Once all tests pass locally:

### 1. Commit Changes
```bash
cd flutter-interview-questions
git add .
git commit -m "Added 6 new questions (358-363) and disabled Buy Me a Coffee

- Added questions: Flexible vs Expanded, Responsive UI, Clean Architecture,
  App Crashes, Polymorphism, Stateful Lifecycle
- Commented out all Buy Me a Coffee components for later use
- Updated category counts and metadata

Co-Authored-By: Claude Sonnet 4.5 <noreply@anthropic.com>"
```

### 2. Push to GitHub (triggers auto-deploy on Vercel)
```bash
git push origin main
```

### 3. Verify Deployment
- Vercel will automatically build and deploy
- Wait 2-3 minutes for deployment to complete
- Check your production URL: `https://your-site.vercel.app`

---

## 🎯 Quick Commands Reference

| Command | Purpose |
|---------|---------|
| `npm install` | Install dependencies (first time) |
| `npm run dev` | Start development server |
| `npm run build` | Build production site |
| `npm run start` | Serve production build locally |
| `npm run lint` | Check code quality |

---

## 📞 Need Help?

### Console Output Examples

**✅ Good (No Errors):**
```
▲ Next.js 15.x
✓ Ready in 2.5s
✓ Compiled successfully
```

**❌ Bad (Has Errors):**
```
X Error: Failed to compile
./src/components/BuyMeCoffeeButton.tsx
Module not found: Can't resolve...
```

If you see errors:
1. Read the error message carefully
2. Check the file path mentioned
3. Verify imports are commented out properly
4. Restart dev server

---

## 🎉 Success!

If you can:
- ✅ Open `http://localhost:3000`
- ✅ See 372 questions
- ✅ View question #358 with full answer
- ✅ Search and filter works
- ✅ No "Buy Me a Coffee" visible

**You're all set!** 🚀

---

**Last Updated:** March 2, 2026
**Version:** 1.1.0
**Next.js:** 15+
**Total Questions:** 372
