import { execFileSync } from "node:child_process";

// Explicitly target the choir's provisioned production D1 database.
const args = [
  "exec", "emdash", "migrate",
  "--account-id", "ad7f331b664a28764f63030ae000ca96",
  "--d1", "london-gaelic-choir-cms"
];
const fingerprint = "285890fac5001ffaf99e80fbdc4ab453c4a977ffd2e5a42793bc0911ce9d967a";

const status = JSON.parse(execFileSync("pnpm", [...args, "--status", "--json"], {
  encoding: "utf8",
  stdio: ["ignore", "pipe", "inherit"]
}));

if (status.target.fingerprint !== fingerprint) {
  throw new Error("Unexpected production database; refusing to migrate");
}

const applyArgs = [...args, "--expected-target-fingerprint", fingerprint];

if (status.lock) {
  // The first production request stopped after 51 migrations. Its lock
  // was verified stale against the database before this deployment.
  if (status.lock.id !== "1797898106560" || status.knownApplied.length !== 51) {
    throw new Error("Unexpected migration lock; inspect its status before taking it over");
  }
  applyArgs.push("--take-over-lock", status.lock.id);
}

execFileSync("pnpm", applyArgs, { stdio: "inherit" });
execFileSync("pnpm", [...args, "--check"], { stdio: "inherit" });
