// Drop Next's build cache before a production build.
//
// Vercel restores .next/cache from the previous deployment. When it is
// restored, builds that have to recompile fail with
//
//   Module not found: Can't resolve '@vercel/turbopack-next/internal/font/google/font'
//   next/font/google queries have exactly one entry
//
// pointing at Raleway, a font nobody touched. A build that recompiles nothing
// passes, which is what makes it look intermittent. The same tree builds clean
// from a fresh clone with a fresh install every time, on any machine.
//
// A first attempt deleted only .next/cache/turbopack. That directory does not
// exist for a production build, so it did nothing and the next build failed the
// same way. This clears the whole cache directory.
//
// The cost is a few seconds per build plus a cold fetch-cache, so the Substack
// posts are fetched fresh at build time instead of being reused. Correct builds
// are worth more than that.
import { rmSync } from "node:fs";

for (const dir of [".next/cache", ".next/dev/cache"]) {
  rmSync(dir, { recursive: true, force: true });
}
