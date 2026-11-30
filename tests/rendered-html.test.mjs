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

test("server-renders the NIB snake game shell", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>NIB — Pocket Snake<\/title>/i);
  assert.match(html, /NIB/i);
  assert.match(html, /pocket snake/i);
  assert.match(html, /nib-shell|SnakeGame|Play/i);
  assert.doesNotMatch(html, /codex-preview|Your site is taking shape|SkeletonPreview/i);
});

test("keeps snake game interactions in the page source", async () => {
  const page = await (await import("node:fs/promises")).readFile(
    new URL("../app/components/snake-game.tsx", import.meta.url),
    "utf8",
  );

  assert.match(page, /queueDir/);
  assert.match(page, /onTouchStart/);
  assert.match(page, /nib-pad/);
  assert.match(page, /localStorage\.setItem\("nib-high"/);
});

test("home route responds", async () => {
  const response = await render("/");
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
});
