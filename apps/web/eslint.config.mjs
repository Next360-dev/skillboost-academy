import { dirname } from "path";
import { fileURLToPath } from "url";
import { FlatCompat } from "@eslint/eslintrc";
import dsPlugin from "./eslint-plugin-ds.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const compat = new FlatCompat({
  baseDirectory: __dirname,
});

const eslintConfig = [
  ...compat.extends("next/core-web-vitals"),
  {
    plugins: {
      ds: dsPlugin,
    },
    rules: {
      "ds/no-glass-in-dashboard": "error",
      "ds/no-arbitrary-spacing": "warn",
      "ds/no-direct-magicui": "error",
      "ds/no-transition-all": "warn",
    },
  },
];

export default eslintConfig;
