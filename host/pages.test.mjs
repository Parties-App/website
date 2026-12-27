import assert from "node:assert/strict";
import { readdir, readFile } from "node:fs/promises";
import { test } from "node:test";

const folder = new URL("../public/", import.meta.url);
const pages = (await readdir(folder)).filter((name) => name.endsWith(".html"));

for (const name of pages) {
  test(`${name} has no gap left to fill in`, async () => {
    const text = await readFile(new URL(name, folder), "utf8");
    // The policy is written with [PUBLISHER], [CONTACT] and [DATE] until the owner names them.
    assert.deepEqual(text.match(/\[[A-Z][A-Z ]+\]/g) ?? [], []);
  });
}
