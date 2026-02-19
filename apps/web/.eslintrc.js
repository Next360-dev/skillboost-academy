/**
 * .eslintrc.js
 * 
 * Wired as per MIGRATION_CHECKLIST.md foundation steps.
 * Loads the local custom design system plugin to enforce premium UI constraints.
 */

module.exports = {
  extends: ["next/core-web-vitals"],
  plugins: ["./eslint-plugin-ds.js"],
  rules: {
    "ds/no-glass-in-dashboard": "error",
    "ds/no-arbitrary-spacing": "warn",
    "ds/no-direct-magicui": "error",
    "ds/no-transition-all": "warn",
  },
};
