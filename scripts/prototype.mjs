import { readFile, writeFile } from "node:fs/promises";
import { resolve } from "node:path";
import { build } from "esbuild";
import postcss from "postcss";
import tailwindcss from "tailwindcss";
import autoprefixer from "autoprefixer";

const assets = new Map();
async function embed(path) {
  if (!assets.has(path)) {
    const contents = await readFile(resolve("public", path.slice(1)));
    const mime = path.endsWith(".svg") ? "image/svg+xml" : path.endsWith(".webp") ? "image/webp" : "font/woff2";
    assets.set(path, `data:${mime};base64,${contents.toString("base64")}`);
  }
  return assets.get(path);
}

async function replaceAssets(contents, pattern) {
  for (const path of new Set(contents.match(pattern))) contents = contents.replaceAll(path, await embed(path));
  return contents;
}

const javascript = await build({
  entryPoints: ["scripts/prototype-entry.tsx"],
  bundle: true,
  write: false,
  platform: "browser",
  minify: true,
  target: "es2022",
  jsx: "automatic",
  define: {
    "process.env.NODE_ENV": '"production"',
    "process.env.NEXT_PUBLIC_STANDALONE": '"true"',
    "process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID": "undefined",
    "process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID": "undefined",
    "process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY": "undefined",
  },
  plugins: [{
    name: "inline-prototype-assets",
    setup(builder) {
      builder.onLoad({ filter: /[\/](components|lib)[\/].*\.tsx?$/ }, async ({ path }) => {
        const source = await readFile(path, "utf8");
        return {
          contents: await replaceAssets(source, /\/mark\.svg|\/team\/[\w-]+\.webp/g),
          loader: path.endsWith(".tsx") ? "tsx" : "ts",
        };
      });
    },
  }],
});
const css = await postcss([tailwindcss, autoprefixer]).process(await readFile("app/globals.css", "utf8"), { from: "app/globals.css" });
const inlineCss = await replaceAssets(css.css, /\/fonts\/[\w-]+\.woff2/g);
const inlineJs = javascript.outputFiles[0].text.replace(/<\/script/gi, "<\\/script");
const favicon = await embed("/mark.svg");
await writeFile("prototype.html", `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>6:32 Solutions — Standalone Prototype</title>
<link rel="icon" href="${favicon}">
<script>try{document.documentElement.dataset.theme=localStorage.getItem('632-theme')==='dark'?'dark':'light'}catch{}</script>
<style>${inlineCss}</style>
</head>
<body><div id="studio"></div><script>${inlineJs}</script></body>
</html>
`);
