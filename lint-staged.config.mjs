// Runs on `git commit`, only on staged files (installed by `pnpm install` at the repo root).
// Fast checks only — the full suite runs in CI. See docs/guides/development-workflow.md.
const quote = (files) => files.map((file) => `"${file}"`).join(" ");

export default {
  // Frontend: format, then lint. Commands run inside frontend/ so its configs are used.
  "frontend/**/*.{ts,tsx,js,mjs,json,css,md,html}": (files) =>
    `pnpm --dir frontend exec prettier --write --ignore-unknown ${quote(files)}`,
  "frontend/**/*.{ts,tsx}": (files) =>
    `pnpm --dir frontend exec eslint --max-warnings=0 --no-warn-ignored ${quote(files)}`,
  // Backend: google-java-format via Spotless (formats the module; only staged files are re-added).
  "backend/**/*.java": () => 'sh -c "cd backend && ./mvnw -q spotless:apply"',
};
