import assert from "node:assert/strict";
import { access, readFile } from "node:fs/promises";
import test from "node:test";

const root = new URL("../", import.meta.url);

async function render(pathname = "/") {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}-${pathname}`);
  const { default: worker } = await import(workerUrl.href);
  return worker.fetch(
    new Request(`http://localhost${pathname}`, { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the Class Act landing page", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);
  const html = await response.text();
  assert.match(html, /<html[^>]*lang="en"/i);
  assert.match(html, /<title>Public power requires public accountability \| Class Act<\/title>/i);
  assert.match(html, /Skip to main content/);
  assert.match(html, /<main[^>]*id="main-content"/i);
  assert.match(html, /Public power requires/);
  assert.match(html, /CA-MAT-0001/);
  assert.match(html, /WORKING PROTOTYPE/);
  assert.match(html, /href="\/act"[^>]*>Act</);
  assert.doesNotMatch(html, /codex-preview|react-loading-skeleton|Your site is taking shape/i);
});

test("renders a deep-linked public Case File", async () => {
  const response = await render("/matters/brown-v-board");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /Public-school segregation challenge/);
  assert.match(html, /CA-MAT-0001/);
  assert.match(html, /Official records reviewed/);
  assert.match(html, /No Act/);
  assert.match(html, /Known defenses and contrary positions/);
  assert.match(html, /Revision history/);
  assert.match(html, /No campaign/);
});

test("renders the six-Act chooser with explicit legal boundaries", async () => {
  const response = await render("/act");
  assert.equal(response.status, 200);
  const html = await response.text();
  assert.match(html, /There is more than one way to act/);
  for (const act of ["Follow", "Share", "Inform", "Seek Review", "Stand", "Support"]) {
    assert.match(html, new RegExp(`>${act}<`));
  }
  assert.match(html, /Action is not legal status/);
  assert.doesNotMatch(html, /Join the lawsuit/);
});

test("keeps the starter preview and confidential stores out of the public app", async () => {
  await assert.rejects(access(new URL("app/_sites-preview", root)));
  const [packageJson, hosting, publicData] = await Promise.all([
    readFile(new URL("package.json", root), "utf8"),
    readFile(new URL(".openai/hosting.json", root), "utf8"),
    readFile(new URL("data/matters.json", root), "utf8"),
  ]);
  assert.doesNotMatch(packageJson, /react-loading-skeleton/);
  assert.doesNotMatch(hosting, /project_id/);
  assert.doesNotMatch(publicData, /homeAddress|potentialParticipants|conflictCheck|privilegedMaterial/i);
});
