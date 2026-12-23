import assert from "node:assert/strict";
import { test } from "node:test";
import { RELEASES, server } from "./server.mjs";

/** GitHub with these tags in its feed, the newest first, and these files. */
function github(t, tags, files, status = 200) {
  const feed = tags.map((tag) => `<link rel="alternate" type="text/html" href="${RELEASES}/tag/${tag}"/>`).join("\n");
  t.mock.method(globalThis, "fetch", async (address) =>
    address.endsWith(".atom")
      ? new Response(feed, { status })
      : new Response(null, { status: files.some((file) => address.endsWith(`/${file}`)) ? 302 : 404 }),
  );
}
const way = async (path) => (await server(path)).headers.get("Location");

test("the newest package of each channel", async (t) => {
  const files = ["v2.1.0-beta.1/parties-server-2.1.0-beta.1-windows-x86_64.zip", "v2.0.0/parties-server-2.0.0-windows-x86_64.zip"];
  github(t, ["client-v2.2.0", "v2.1.0-beta.1", "v2.0.0"], files);
  assert.equal(await way("/server/beta/latest/windows-x86_64"), `${RELEASES}/download/${files[0]}`);
  assert.equal(await way("/server/stable/latest/windows-x86_64"), `${RELEASES}/download/${files[1]}`);
});

test("a release without the package is passed over", async (t) => {
  const file = "v2.0.0/parties-server-2.0.0-linux-arm64.deb";
  github(t, ["v0.1.0.57", "v2.0.1", "v2.0.0"], [file]);
  assert.equal(await way("/server/beta/latest/debian-arm64"), `${RELEASES}/download/${file}`);
});

test("without a package the way leads to the releases, and nobody keeps it", async (t) => {
  github(t, ["v2.0.0"], []);
  const answer = await server("/server/beta/latest/fedora-x86_64");
  assert.equal(answer.headers.get("Location"), RELEASES);
  assert.equal(answer.headers.get("Cache-Control"), "no-store");
  github(t, [], [], 429);
  assert.equal(await way("/server/beta/latest/fedora-x86_64"), RELEASES);
  t.mock.method(globalThis, "fetch", async () => { throw new TypeError("no network"); });
  assert.equal(await way("/server/beta/latest/fedora-x86_64"), RELEASES);
});

test("wrong addresses", async () => {
  for (const path of ["/server/", "/server/nightly/latest/windows-x86_64", "/server/beta/latest/constructor", "/server/beta/latest/"]) {
    assert.equal(await server(path), null, path);
  }
});
