// Looks at the site from outside: `node host/look.mjs https://parties.app [minutes]`. With minutes it tries again until then,
// because a new address has no certificate at first.
import { setTimeout as sleep } from "node:timers/promises";

const [address, minutes = "0"] = process.argv.slice(2);
const ask = (path, headers = {}) =>
  fetch(new URL(path, address), { headers, redirect: "manual", signal: AbortSignal.timeout(20_000) });

function hold(right, sentence) {
  if (!right) {
    throw new Error(sentence);
  }
}

async function look() {
  const page = await ask("/");
  const text = await page.text();
  hold(page.status === 200 && text.includes("<title>Parties"), `The page answers ${page.status} and is not the one of Parties`);
  hold(page.headers.get("Content-Security-Policy")?.includes("default-src 'none'"), "The headers of _headers are missing");
  hold(!page.headers.has("X-Robots-Tag"), "The host tells search engines to stay away");

  const lost = await ask("/there-is-no-such-page");
  hold(lost.status === 404, `A wrong address answers ${lost.status} instead of 404`);
  hold((await lost.text()).includes("This room is empty"), "A wrong address does not show 404.html");

  const policy = await ask("/privacy");
  hold(policy.status === 200 && (await policy.text()).includes("<h1>Privacy policy</h1>"), "The privacy policy is missing");

  const server = await ask("/server/beta/latest/windows-x86_64");
  const way = server.headers.get("Location");
  hold(server.status === 302 && way?.startsWith("https://github.com/"), "The downloads of the server lead nowhere");

  for (const file of ["/robots.txt", "/sitemap.xml", "/media/share.jpg", "/favicon.ico"]) {
    hold((await ask(file)).status === 200, `${file} is missing`);
  }
  const files = new Set([...text.matchAll(/(?:src|href)="((?:media|fonts)\/[^"]+|site\.[a-z]+)"/g)].map((found) => found[1]));
  for (const file of files) {
    const answer = await ask(file);
    hold(answer.status === 200, `${file} answers ${answer.status}`);
    if (file.endsWith(".mp4")) {
      const start = await ask(file, { Range: "bytes=0-1" });
      const right = start.status === 206 && (await start.arrayBuffer()).byteLength === 2;
      hold(right, `${file} does not come in parts, and Safari will not play it`);
      hold(start.headers.get("Cache-Control")?.includes("max-age=2592000"), `${file} is not kept by browsers`);
    }
  }
  return files.size;
}

const until = Date.now() + Number(minutes) * 60_000;
for (;;) {
  try {
    console.log(`${address} is as it should be, with ${await look()} files of the page.`);
    break;
  } catch (error) {
    if (Date.now() >= until) {
      console.log(`::error::${address}: ${error.message}${error.cause ? ` (${error.cause.message})` : ""}`);
      process.exitCode = 1;
      break;
    }
    console.log(`Not yet: ${error.message}`);
    await sleep(15_000);
  }
}
