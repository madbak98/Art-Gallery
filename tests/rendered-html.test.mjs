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
  assert.match(html, /Make/i);
  assert.match(html, /room/i);
  assert.match(html, /Selected/i);
  assert.match(html, /works/i);
  assert.match(html, /Slow/i);
  assert.match(html, /down\./i);
  assert.match(html, /Art, in the/i);
  assert.match(html, /present tense\./i);
  assert.match(html, /A Room for Blue/i);
  assert.match(html, /class="hover-work-row"/i);
  assert.match(html, /href="\/archive\/a-room-for-blue"/i);
  assert.match(html, /id="works"/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|SkeletonPreview/i);
});

test("keeps gallery interactions in the page source", async () => {
  const page = await (await import("node:fs/promises")).readFile(
    new URL("../app/page.tsx", import.meta.url),
    "utf8",
  );

  assert.match(page, /hover-work-row/);
  assert.match(page, /work-preview/);
  assert.match(page, /href=\{`\/archive\/\$\{work\.slug\}`\}/);
  assert.match(page, /mailto:hello@muse24\.art/);
});

test("renders the connected gallery routes", async () => {
  for (const path of ["/exhibitions", "/artists", "/archive", "/visit", "/artists/nadia-al-sayegh", "/archive/a-room-for-blue", "/exhibitions/things-in-the-corner"]) {
    const response = await render(path);
    assert.equal(response.status, 200, path);
    assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i, path);
  }
});
