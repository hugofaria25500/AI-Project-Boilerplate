// Commit messages follow Conventional Commits (see .claude/rules/git.md).
export default {
  extends: ["@commitlint/config-conventional"],
  rules: {
    // "Summary ≤ 72 chars" from git.md.
    "subject-max-length": [2, "always", 72],
  },
};
