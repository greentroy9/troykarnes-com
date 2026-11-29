// Drop Turbopack's persistent cache before a production build.
//
// Vercel restores .next/cache from the previous deployment. When that cache
// contains Turbopack's font modules, any build that has to recompile fails
// with "next/font/google queries have exactly one entry", pointing at a font
// nobody touched (Raleway, in our case). A build that recompiles nothing
// passes, which is what makes it look intermittent.
//
// Everything else in .next/cache is left alone, so npm and the rest of the
// build cache still do their job. This costs a few seconds per build.
import { rmSync } from "node:fs";

for (const dir of [".next/cache/turbopack", ".next/dev/cache/turbopack"]) {
  rmSync(dir, { recursive: true, force: true });
}
