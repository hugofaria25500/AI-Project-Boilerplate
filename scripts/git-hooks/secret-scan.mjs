// Pre-commit secret scan with gitleaks (https://github.com/gitleaks/gitleaks).
// gitleaks is a separate install; without it we warn and continue — CI scans every push anyway.
import { spawnSync } from "node:child_process";

const probe = spawnSync("gitleaks", ["version"], { stdio: "ignore" });
if (probe.error || probe.status !== 0) {
  console.warn(
    "⚠ gitleaks not available — local secret scan skipped (CI still scans).",
  );
  process.exit(0);
}

const scan = spawnSync(
  "gitleaks",
  ["git", "--pre-commit", "--staged", "--redact", "--no-banner"],
  {
    stdio: "inherit",
  },
);
process.exit(scan.status ?? 1);
