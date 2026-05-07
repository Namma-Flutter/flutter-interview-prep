# Security Policy

## Supported Versions

| Version | Supported |
|---------|-----------|
| 2.x.x  | Yes       |
| < 2.0   | No        |

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it responsibly:

1. **Do NOT** open a public GitHub issue
2. Use [GitHub Security Advisories](https://github.com/namma-flutter/flutter-interview-prep/security/advisories/new) to report privately

### What to include

- Description of the vulnerability
- Steps to reproduce
- Potential impact
- Suggested fix (if any)

### Response timeline

- **Acknowledgment:** Within 48 hours
- **Assessment:** Within 1 week
- **Fix:** Depending on severity, typically within 2 weeks

## Scope

This is a static site with no backend, database, or user authentication. The primary security concerns are:

- XSS through user-contributed content in `questions.json`
- Dependency vulnerabilities in npm packages
- Exposed secrets in git history or environment variables

Thank you for helping keep this project secure.
