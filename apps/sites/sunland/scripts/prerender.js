// Writes one HTML file per route into dist/, using the server build in dist-server/.
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname } from "node:path";
import { fileURLToPath, URL } from "node:url";

const fromRoot = (path) => fileURLToPath(new URL(`../${path}`, import.meta.url));

const { getPrerenderPaths, render } = await import(new URL("../dist-server/entry-server.js", import.meta.url).href);
const template = await readFile(fromRoot("dist/index.html"), "utf8");

// React puts image preloads and meta tags in front of the markup; they belong in the head.
const LEADING_HEAD_TAGS = /^(?:<(?:link rel="preload"|meta )[^>]*\/>)+/;

const toDocument = (path, page) => {
  const headTags = page.html.match(LEADING_HEAD_TAGS)?.[0] ?? "";
  return template
    .replace("<!--app-head-->", () => page.head + headTags)
    .replace('<div id="root"><!--app-html--></div>', () => {
      const markup = page.html.slice(headTags.length);
      return `<div id="root" data-path="${path}">${markup}</div>${page.hydration}`;
    });
};

for (const path of await getPrerenderPaths()) {
  const file = path === "/" ? "dist/index.html" : `dist${path}.html`;
  await mkdir(dirname(fromRoot(file)), { recursive: true });
  await writeFile(fromRoot(file), toDocument(path, await render(path)), "utf8");
  console.log(`pre-rendered ${path}`);
}

