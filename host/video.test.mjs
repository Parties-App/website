import assert from "node:assert/strict";
import { test } from "node:test";
import video, { part } from "./video.mjs";

const FILE = "0123456789";
const env = {
  FILES: {
    fetch: async (request) =>
      request.url.endsWith("/there.mp4")
        ? new Response(FILE, { headers: { ETag: '"one"', "Content-Type": "video/mp4", "Content-Length": "10" } })
        : new Response("nothing here", { status: 404 }),
  },
};
const ask = (headers, name = "there.mp4") => video.fetch(new Request(`https://example.org/${name}`, { headers }), env);

test("a part of the file", async () => {
  // What Safari asks first.
  const answer = await ask({ Range: "bytes=0-1" });
  assert.equal(answer.status, 206);
  assert.equal(answer.headers.get("Content-Range"), "bytes 0-1/10");
  assert.equal(answer.headers.get("Content-Length"), "2");
  assert.equal(answer.headers.get("Content-Type"), "video/mp4");
  assert.equal(await answer.text(), "01");
});

test("which bytes a header means", () => {
  assert.deepEqual(part("bytes=4-", 10), [4, 9]);
  assert.deepEqual(part("bytes=4-400", 10), [4, 9]);
  assert.deepEqual(part("bytes=-3", 10), [7, 9]);
  assert.deepEqual(part("bytes=-30", 10), [0, 9]);
  assert.equal(part("bytes=10-", 10), false);
  assert.equal(part("bytes=-0", 10), false);
  for (const whole of [null, "bytes=-", "bytes=5-2", "bytes=0-1,4-5", "lines=1-2"]) {
    assert.equal(part(whole, 10), null, String(whole));
  }
});

test("the whole file", async () => {
  for (const headers of [{}, { Range: "bytes=0-1,4-5" }, { Range: "bytes=0-1", "If-Range": '"another"' }]) {
    const answer = await ask(headers);
    assert.equal(answer.status, 200);
    assert.equal(answer.headers.get("Accept-Ranges"), "bytes");
    assert.equal(await answer.text(), FILE);
  }
  assert.equal((await ask({ Range: "bytes=0-1", "If-Range": '"one"' })).status, 206);
});

test("what is not there", async () => {
  const beyond = await ask({ Range: "bytes=50-" });
  assert.equal(beyond.status, 416);
  assert.equal(beyond.headers.get("Content-Range"), "bytes */10");
  assert.equal((await ask({ Range: "bytes=0-1" }, "gone.mp4")).status, 404);
});
