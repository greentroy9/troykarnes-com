// Production build, with one retry.
//
// Next 16.2.6's Turbopack intermittently fails to resolve next/font/google:
//
//   Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'
//   next/font/google queries have exactly one entry
//
// It names whichever font it happened to be resolving, usually Raleway, never
// a font the commit touched. It is a race, not a cache problem: the identical
// tree failed once and then built twice in a row locally with nothing changed,
// and it got likelier when the redesign took app/layout.js from three Google
// font families to five. The journal needs the original three, so dropping any
// is not an option.
//
// Next 16.2.6 is the newest stable release, and 16.5 is still a release
// candidate, so there is nowhere to upgrade to yet. Until there is, retry once
// from a clean .next. A retry costs seconds; a failed deploy costs a release.
//
// Worth knowing: a failed build is safe. Vercel keeps serving the previous
// deployment, so the live site is never left broken by this.
import { spawnSync } from "node:child_process";
import { rmSync } from "node:fs";

function build(attempt) {
  console.log(`\n> next build (attempt ${attempt})\n`);
  return spawnSync("npx", ["next", "build"], {
    stdio: "inherit",
    shell: process.platform === "win32",
  }).status;
}

let status = build(1);

if (status !== 0) {
  console.log(
    "\n> Build failed. This is usually the intermittent next/font/google\n" +
      "> resolution bug in Turbopack. Clearing .next and retrying once.\n"
  );
  rmSync(".next", { recursive: true, force: true });
  status = build(2);
}

process.exit(status ?? 1);
