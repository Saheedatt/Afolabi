/**
 * Build step after `vite build` and the server build of src/entry-server.tsx.
 * The Vite plugin in vite.config.ts has already written dist/<route>/index.html for every route with
 * its own title and preview tags; this fills each file's empty <div id="root"> with that page rendered
 * to HTML. dist/404.html gets the "Nothing here" page. The server build is deleted afterwards.
 */
import { readdirSync, readFileSync, rmSync, statSync, writeFileSync } from "node:fs";
import { join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";

const dist = join(process.cwd(), "dist");
const ssrDir = join(process.cwd(), "dist-ssr");
const { render } = await import(pathToFileURL(join(ssrDir, "entry-server.js")).href);

function pages(dir) {
  const out = [];
  for (const name of readdirSync(dir)) {
    const full = join(dir, name);
    if (statSync(full).isDirectory()) {
      if (dir === dist && (name === "assets" || name === "media")) continue;
      out.push(...pages(full));
    } else if (name === "index.html") out.push(full);
  }
  return out;
}

const ROOT = '<div id="root"></div>';
let count = 0;
const fill = (file, url) => {
  const html = readFileSync(file, "utf8");
  if (!html.includes(ROOT)) throw new Error(`No empty root in ${file}`);
  writeFileSync(file, html.replace(ROOT, `<div id="root">${render(url)}</div>`));
  count++;
};

for (const file of pages(dist)) {
  const dir = relative(dist, join(file, ".."));
  fill(file, dir ? "/" + dir.split(sep).join("/") : "/");
}
fill(join(dist, "404.html"), "/this-page-does-not-exist");
rmSync(ssrDir, { recursive: true, force: true });
console.log(`prerendered ${count} pages`);
