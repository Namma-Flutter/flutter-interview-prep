/**
 * Application version information
 * Single source of truth for version across the app
 *
 * Update these values when releasing a new version:
 * 1. Update CHANGELOG.md
 * 2. Update package.json
 * 3. Update data/questions.json metadata
 * 4. Update these constants
 */

export const APP_VERSION = '2.3.0';
export const APP_VERSION_DATE = '2026-03-12';
export const APP_VERSION_NAME = 'Configuration Cleanup & Deployment Optimization';

/**
 * Full version string for display
 * Example: "Version 1.1.0"
 */
export const getVersionString = () => `Version ${APP_VERSION}`;

/**
 * Formatted date string for display
 * Example: "Mar 02, 2026"
 */
export const getVersionDate = () => {
  return new Date(APP_VERSION_DATE).toLocaleDateString('en-US', {
    month: 'short',
    day: '2-digit',
    year: 'numeric'
  });
};
