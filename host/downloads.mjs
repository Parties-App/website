// Whether the downloads of the page are there: `node host/downloads.mjs`.
import { readFile } from "node:fs/promises";
import { RELEASES, server } from "./server.mjs";

const page = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
const links = (form) => new Set([...page.matchAll(form)].map((found) => found[1]));

function say(there, right, wrong) {
  console.log(there ? `There: ${right}` : `::error::${wrong}`);
  if (!there) {
    process.exitCode = 1;
  }
}

for (const link of links(/href="(https:\/\/(?:depot\.parties\.app|github\.com)\/[^"]+)"/g)) {
  // Depot answers with the way to the package, which need not be downloaded.
  const answer = await fetch(link, { redirect: "manual", signal: AbortSignal.timeout(20_000) });
  await answer.body?.cancel();
  say(answer.status === 200 || answer.status === 302, link, `${link} answers ${answer.status}: a button would lead nowhere`);
}
for (const link of links(/href="(https:\/\/apps\.apple\.com\/[^"]+)"/g)) {
  // Apple leads to the page of a country first, and answers 404 when the application is not there.
  const answer = await fetch(link, { signal: AbortSignal.timeout(20_000) });
  await answer.body?.cancel();
  say(answer.status === 200, link, `${link} answers ${answer.status}: the application is not in the App Store`);
}
for (const link of links(/href="(\/server\/[^"]+)"/g)) {
  const way = (await server(link))?.headers.get("Location");
  say(way && way !== RELEASES, `${link}, ${way}`, `${link} finds no package in the newest releases on GitHub`);
}
