# Answer Format Guide

Complete guide to all supported markdown formats for question answers.

---

## 📝 Text Formatting

### Paragraphs
```markdown
This is a paragraph. It will have proper spacing and line breaks.

This is another paragraph. Leave a blank line between paragraphs.
```

**Result:** Normal text with proper spacing

---

### Bold Text
```markdown
**This text is bold**
__This is also bold__
```

**Result:** **This text is bold**

---

### Italic Text
```markdown
*This text is italic*
_This is also italic_
```

**Result:** *This text is italic*

---

### Bold + Italic
```markdown
***This is bold and italic***
**_This is also bold and italic_**
```

**Result:** ***Bold and italic text***

---

### Inline Code
```markdown
Use `setState()` to update the widget state.
The `BuildContext` provides access to the widget tree.
```

**Result:** Gray background with monospace font

---

## 📋 Lists

### Bullet Points (Unordered List)
```markdown
* First item
* Second item
* Third item
  * Nested item
  * Another nested item
* Fourth item
```

**Result:**
- Proper bullet points
- Indented nested lists
- Consistent spacing

---

### Numbered Lists (Ordered List)
```markdown
1. First step
2. Second step
3. Third step
   1. Sub-step A
   2. Sub-step B
4. Fourth step
```

**Result:**
1. Numbered items
2. Auto-incrementing numbers
3. Nested numbering support

---

### Mixed Lists
```markdown
1. First numbered item
   * Bullet point under number
   * Another bullet
2. Second numbered item
   1. Nested number
   2. Another nested number
```

---

## 🔗 Links

### Markdown Links
```markdown
[Flutter Documentation](https://flutter.dev)
[Watch this video](https://www.youtube.com/watch?v=example)
```

**Result:** Clickable blue links that open in new tab

---

### Plain URLs (Auto-linked)
```markdown
https://flutter.dev
https://www.youtube.com/watch?v=example
```

**Result:** Automatically converted to clickable links that open in new tab

---

### Links in Text
```markdown
Check out the [official docs](https://flutter.dev) for more information.
You can also visit https://dart.dev directly.
```

---

## 💻 Code Blocks

### With Language Specification
````markdown
```dart
class MyWidget extends StatelessWidget {
  @override
  Widget build(BuildContext context) {
    return Container(
      child: Text('Hello World'),
    );
  }
}
```
````

**Features:**
- ✅ Syntax highlighting for Dart
- ✅ Language label (top-left): "DART"
- ✅ Copy button (top-right)
- ✅ Max height with scroll
- ✅ Dark theme (VS Code style)

---

### Supported Languages

**Mobile Development:**
```dart
// Dart code
```

```kotlin
// Kotlin code
```

```swift
// Swift code
```

```java
// Java code
```

**Web Development:**
```javascript
// JavaScript code
```

```typescript
// TypeScript code
```

```html
<!-- HTML code -->
```

```css
/* CSS code */
```

**Other Languages:**
```python
# Python code
```

```json
{
  "key": "value"
}
```

```yaml
key: value
```

```bash
# Bash commands
npm install
```

```sql
SELECT * FROM users;
```

```xml
<root></root>
```

---

### Without Language (Plain Text)
````markdown
```
Plain text code block
No syntax highlighting
```
````

**Result:** Code block with "TEXT" label, no syntax highlighting

---

### Multiple Code Blocks in One Answer
````markdown
Here's the Dart code:

```dart
void main() {
  print('Hello');
}
```

And here's the JSON config:

```json
{
  "name": "MyApp"
}
```
````

**Result:** Multiple independent code blocks, each with own copy button

---

## 📊 Tables

### Basic Table
```markdown
| Feature | StatefulWidget | StatelessWidget |
|---------|----------------|-----------------|
| State | Mutable | Immutable |
| Performance | Slower | Faster |
| Use Case | Dynamic UI | Static UI |
```

**Features:**
- ✅ Blue header row
- ✅ Zebra striping (alternating row colors)
- ✅ Hover effects
- ✅ Horizontal scroll on mobile
- ✅ Rounded corners with shadow

---

### Table with Alignment
```markdown
| Left Aligned | Center Aligned | Right Aligned |
|:-------------|:--------------:|--------------:|
| Text | Text | Text |
| More text | More text | More text |
```

**Alignment:**
- `:---` = Left aligned (default)
- `:---:` = Center aligned
- `---:` = Right aligned

---

### Table with Multiple Columns
```markdown
| Feature | GetX | BLoC | Riverpod | Provider |
|---------|------|------|----------|----------|
| Syntax | Simple | Complex | Moderate | Simple |
| Learning Curve | Easy | Hard | Moderate | Easy |
| Performance | Fast | Fast | Fast | Moderate |
| Boilerplate | Low | High | Medium | Medium |
```

**Result:** Wide tables scroll horizontally on mobile

---

### Table with Code in Cells
```markdown
| Method | Syntax | Description |
|--------|--------|-------------|
| setState | `setState(() {})` | Updates state |
| build | `Widget build(context)` | Builds UI |
```

**Result:** Inline code renders inside table cells

---

## 📌 Headings

### Heading Level 2 (Subsection)
```markdown
## Introduction
```

**Style:** Large, bold, gray text with spacing

---

### Heading Level 3 (Sub-subsection)
```markdown
### Key Points
```

**Style:** Medium, bold, gray text with spacing

---

### Heading Hierarchy
```markdown
## Main Topic

### Subtopic 1
Content here...

### Subtopic 2
Content here...

## Another Main Topic
```

---

## 💬 Blockquotes

### Simple Quote
```markdown
> This is a blockquote.
> It can span multiple lines.
```

**Result:** Blue left border with light blue background

---

### Nested Quotes
```markdown
> First level quote
>> Second level quote
>>> Third level quote
```

---

### Quote with Formatting
```markdown
> **Important:** Always use `const` constructors when possible.
>
> This improves performance significantly.
```

---

## 📐 Horizontal Rules

```markdown
Content above

---

Content below
```

**Alternative syntax:**
```markdown
***
___
```

**Result:** Gray horizontal line with spacing

---

## ✅ Task Lists (Checkboxes)

```markdown
- [x] Completed task
- [ ] Pending task
- [ ] Another pending task
  - [x] Nested completed task
  - [ ] Nested pending task
```

**Result:** Interactive checkboxes (display only, not interactive in rendered HTML)

---

## ~~🔲~~ Strikethrough

```markdown
~~This text is crossed out~~
```

**Result:** Text with line through it

---

## 🎨 Combining Formats

### Complex Example
```markdown
## StatefulWidget vs StatelessWidget

### Key Differences

| Feature | **StatefulWidget** | **StatelessWidget** |
|---------|-------------------|---------------------|
| State | Mutable | Immutable |
| Rebuild | Can rebuild with `setState()` | Cannot rebuild |
| Use Case | Dynamic content | Static content |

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

### Important Notes

> **Remember:** Use StatelessWidget whenever possible for better performance.

**Best Practices:**
* Always use `const` constructors
* Avoid unnecessary rebuilds
* Keep the widget tree shallow

Learn more at [Flutter Documentation](https://flutter.dev/docs).
```

---

## 🚫 Not Supported (Yet)

### Images
```markdown
![Alt text](image.png)  ❌ Not supported yet
```

### LaTeX/Math
```markdown
$$ E = mc^2 $$  ❌ Not supported yet
```

### Mermaid Diagrams
```markdown
```mermaid
graph TD;
  A-->B;
```  ❌ Not supported yet
```

### HTML Embeds
```markdown
<iframe>...</iframe>  ⚠️ Limited support
```

### Footnotes
```markdown
Text with footnote[^1]  ❌ Not supported yet
```

---

## ✍️ Writing Tips

### 1. Use Descriptive Code Block Labels
````markdown
```dart
// ✅ Good - specifies language
```

```
// ❌ Avoid - no language specified
```
````

---

### 2. Add Context Before Code
````markdown
Here's how to implement a StatefulWidget:

```dart
class MyWidget extends StatefulWidget {
  // ...
}
```
````

---

### 3. Use Tables for Comparisons
```markdown
✅ Good - Use table for comparisons:

| Feature | Option A | Option B |
|---------|----------|----------|
| Speed | Fast | Slow |

❌ Avoid - Using bullet points for comparisons:
* Option A is fast
* Option B is slow
```

---

### 4. Break Up Long Answers
```markdown
## Part 1: Introduction
Content...

## Part 2: Implementation
Content...

## Part 3: Best Practices
Content...
```

---

### 5. Use Inline Code for Technical Terms
```markdown
✅ Good: Use `setState()` to update the widget.
❌ Avoid: Use setState() to update the widget.
```

---

## 📱 Mobile Considerations

### Wide Tables
- Automatically scroll horizontally
- Touch-friendly scrolling
- Shadow indicators show scrollable content

### Long Code Blocks
- Max height: 400px
- Vertical scroll with styled scrollbar
- Copy button always visible

### Links
- Large touch targets
- Opens in new tab on mobile browsers

---

## 🎯 Best Practices Summary

### DO ✅
- Use proper heading hierarchy (##, ###)
- Specify language for code blocks
- Use tables for comparisons
- Add blank lines between sections
- Use inline code for technical terms
- Include links to documentation
- Break long answers into sections

### DON'T ❌
- Don't use images (not supported yet)
- Don't nest tables (limited support)
- Don't use HTML heavily (limited support)
- Don't create extremely wide tables (>8 columns)
- Don't use heading level 1 (#) - reserved for page title

---

## 🔍 Testing Your Format

### Preview Locally
```bash
npm run dev
```

Then visit: `http://localhost:3000/questions/[your-question-id]`

### Check These Elements
- [ ] Code blocks have language labels
- [ ] Copy button works
- [ ] Links open in new tab
- [ ] Tables scroll on mobile
- [ ] Zebra striping visible on tables
- [ ] Bold/italic text renders correctly
- [ ] Lists have proper indentation

---

## 📚 Quick Reference

| Format | Syntax | Result |
|--------|--------|--------|
| Bold | `**text**` | **text** |
| Italic | `*text*` | *text* |
| Code | `` `code` `` | `code` |
| Link | `[text](url)` | Clickable link |
| List | `* item` | • item |
| Table | `\| col \|` | Table |
| Code Block | ` ```lang ` | Highlighted block |
| Quote | `> text` | Blockquote |
| Heading | `## text` | Large heading |

---

## 🆘 Common Issues

### Code Block Not Highlighting
**Problem:** Code shows as plain text
**Solution:** Add language after opening backticks:
````markdown
```dart  ← Must specify language
// code here
```
````

### Table Not Rendering
**Problem:** Table shows as plain text
**Solution:** Ensure proper pipe separator format:
```markdown
| Header 1 | Header 2 |  ← Spaces around pipes
|----------|----------|  ← Separator row required
| Cell 1   | Cell 2   |
```

### Links Not Clickable
**Problem:** URL shows as plain text
**Solution:** Ensure proper markdown link syntax or use plain URL:
```markdown
[Link Text](https://example.com)  ← Correct
https://example.com  ← Also works (auto-linked)
```

---

## 📞 Need Help?

If you encounter formatting issues:
1. Check this guide for proper syntax
2. Test in development mode: `npm run dev`
3. Review existing answered questions for examples
4. Check browser console for errors

---

**Last Updated:** February 27, 2026
**Version:** 1.0
**Supported by:** react-markdown + remark-gfm + rehype-raw
