// Whether the downloads of the page are there: `node host/downloads.mjs`. Links to GitHub count as there when their page is.
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
const links = new Set([...page.matchAll(/href="(https:\/\/(?:depot\.parties\.app|github\.com)\/[^"]+)"/g)].map((found) => found[1]));
for (const link of links) {
  // Depot answers with the way to the package, which need not be downloaded.
  const answer = await fetch(link, { redirect: "manual", signal: AbortSignal.timeout(20_000) });
  await answer.body?.cancel();
  const there = answer.status === 200 || answer.status === 302;
  console.log(there ? `There: ${link}` : `::error::${link} answers ${answer.status}: a button of the page would lead nowhere`);
  if (!there) {
    process.exitCode = 1;
  }
}
