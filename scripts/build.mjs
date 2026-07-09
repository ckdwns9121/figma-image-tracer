import { mkdir, readFile, writeFile } from "node:fs/promises";
import { context, build } from "esbuild";

const watch = process.argv.includes("--watch");

await mkdir("dist", { recursive: true });

const shared = {
  bundle: true,
  minify: false,
  sourcemap: "inline",
  target: "es2020",
};

async function writeUiHtml() {
  const template = await readFile("src/ui.html", "utf8");
  const script = await readFile("dist/ui.js", "utf8");
  await writeFile("dist/ui.html", template.replace("<!-- UI_SCRIPT -->", `<script>${script}</script>`));
}

if (watch) {
  const codeContext = await context({
    ...shared,
    entryPoints: ["src/code.ts"],
    outfile: "dist/code.js",
    platform: "browser",
  });
  const uiContext = await context({
    ...shared,
    entryPoints: ["src/ui.ts"],
    outfile: "dist/ui.js",
    platform: "browser",
  });

  await codeContext.watch();
  await uiContext.watch();
  await writeUiHtml();
  console.log("Watching Figma Image Tracer. Re-run build if ui.html changes.");
} else {
  await build({
    ...shared,
    entryPoints: ["src/code.ts"],
    outfile: "dist/code.js",
    platform: "browser",
  });
  await build({
    ...shared,
    entryPoints: ["src/ui.ts"],
    outfile: "dist/ui.js",
    platform: "browser",
  });
  await writeUiHtml();
  console.log("Built dist/code.js and dist/ui.html");
}
