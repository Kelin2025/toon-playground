import { mkdirSync, rmSync } from "node:fs"

const outDir = "./dist"

// Clean and create dist directory
rmSync(outDir, { recursive: true, force: true })
mkdirSync(outDir, { recursive: true })

// Build the HTML entry point
const htmlBuild = await Bun.build({
  entrypoints: ["./index.html"],
  outdir: outDir,
  target: "browser",
  minify: true,
})

if (!htmlBuild.success) {
  console.error("Build failed:", htmlBuild.logs)
  process.exit(1)
}

console.log("✓ Build completed successfully!")
console.log(`✓ Output directory: ${outDir}`)
