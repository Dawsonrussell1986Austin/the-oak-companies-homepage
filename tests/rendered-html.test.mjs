import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);
const previewRoot = new URL("../app/_sites-preview/", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://oak.example/", {
      headers: {
        accept: "text/html",
        host: "oak.example",
        "x-forwarded-host": "oak.example",
        "x-forwarded-proto": "https",
      },
    }),
    {
      ASSETS: {
        fetch: async () => new Response("Not found", { status: 404 }),
      },
    },
    {
      waitUntil() {},
      passThroughOnException() {},
    },
  );
}

test("server-renders the Oak lending homepage", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(
    html,
    /<title>The Oak Companies \| Commercial Real Estate Lending<\/title>/i,
  );
  assert.match(html, /Lending that/);
  assert.match(html, /moves America/);
  assert.match(html, /Commercial Real Estate Lending/i);
  assert.match(html, /aria-label="The Oak Companies"/);
  assert.doesNotMatch(html, /Oak Homepage Studies|Homepage concept switcher/);
  assert.match(html, /https:\/\/oak\.example\/og\.png/);
  assert.match(html, />Investor Login </);
  const publicMarketingCopy = html
    .replace(/<footer[\s\S]*?<\/footer>/i, "")
    .replace(/<script[\s\S]*?<\/script>/gi, "")
    .replace(/Investor Login/gi, "")
    .replace(/<[^>]+>/g, " ");
  assert.doesNotMatch(
    publicMarketingCopy,
    /\b(?:investing|investment|investor|AUM|returns?)\b/i,
  );
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|Starter Project/i);
});

test("keeps the three source concepts separate from the live homepage", async () => {
  const [page, concepts, layout, packageJson] = await Promise.all([
    readFile(new URL("../app/page.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/concepts.tsx", import.meta.url), "utf8"),
    readFile(new URL("../app/layout.tsx", import.meta.url), "utf8"),
    readFile(new URL("../package.json", import.meta.url), "utf8"),
  ]);

  assert.match(page, /return <ConceptOne \/>/);
  assert.doesNotMatch(page, /ConceptTwo|ConceptThree|Homepage Studies/);
  assert.match(concepts, /function ConceptOne\(\)/);
  assert.match(concepts, /function ConceptTwo\(\)/);
  assert.match(concepts, /function ConceptThree\(\)/);
  assert.match(concepts, /mailto:ir@oakrepartners\.com/);
  assert.match(layout, /Commercial Real Estate Lending/);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);

  await assert.rejects(access(previewRoot));
  await Promise.all([
    access(new URL("public/assets/oak-wordmark.png", projectRoot)),
    access(new URL("public/assets/oak-community.jpg", projectRoot)),
    access(new URL("public/og.png", projectRoot)),
  ]);
});
