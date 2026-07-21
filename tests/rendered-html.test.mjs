import assert from "node:assert/strict";
import test from "node:test";

async function render(path = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request(`http://localhost${path}`, { headers: { accept: "text/html" } }),
    {
      ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) },
    },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the MUSE / 24 gallery experience", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>MUSE \/ 24 — Contemporary Art Gallery<\/title>/i);
  assert.match(html, /Look/i);
  assert.match(html, /again\./i);
  assert.match(html, /Things/i);
  assert.match(html, /corner\./i);
  assert.match(html, /A closer/i);
  assert.match(html, /look\./i);
  assert.match(html, /Come/i);
  assert.match(html, /yourself\./i);
  assert.match(html, /MUSE \/ 24 is a home for artists/i);
  assert.match(html, /A Room for Blue/i);
  assert.match(html, /aria-label="Page sections"/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|SkeletonPreview/i);
});

test("keeps gallery interactions in the page source", async () => {
  const page = await (await import("node:fs/promises")).readFile(
    new URL("../app/page.tsx", import.meta.url),
    "utf8",
  );

  assert.match(page, /setMenuOpen/);
  assert.match(page, /setActiveFilter/);
  assert.match(page, /setSelectedWork/);
  assert.match(page, /scrollIntoView/);
  assert.match(page, /window\.open/);
});

test("renders the connected gallery routes", async () => {
  for (const path of ["/exhibitions", "/artists", "/archive", "/visit", "/artists/nadia-al-sayegh", "/archive/a-room-for-blue", "/exhibitions/things-in-the-corner"]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, path);
  }
});
