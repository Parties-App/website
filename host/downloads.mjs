// Whether the downloads of the page are there: `node host/downloads.mjs`.
import { readFile } from "node:fs/promises";

const page = await readFile(new URL("../public/index.html", import.meta.url), "utf8");
const get = (address, headers = {}) => fetch(address, { headers, redirect: "manual", signal: AbortSignal.timeout(20_000) });

function say(there, right, wrong) {
  console.log(there ? `There: ${right}` : `::error::${wrong}`);
  if (!there) {
    process.exitCode = 1;
  }
}

for (const [, id] of page.matchAll(/<a id="([a-z]+)">/g)) {
  say(false, "", `The download for ${id} has no link in public/index.html yet`);
}
const sites = /href="(https:\/\/(?:depot\.parties\.app|github\.com|testflight\.apple\.com|apps\.apple\.com|play\.google\.com)\/[^"]+)"/g;
for (const link of new Set([...page.matchAll(sites)].map((found) => found[1]))) {
  // Depot answers with the way to the package, which need not be downloaded.
  const answer = await get(link);
  await answer.body?.cancel();
  say(answer.status === 200 || answer.status === 302, link, `${link} answers ${answer.status}: a button would lead nowhere`);
}

// The page of the releases is always there, so look at the files of the newest one.
const token = process.env.GITHUB_TOKEN;
const answer = await get(
  "https://api.github.com/repos/Parties-App/parties/releases/latest",
  token ? { Authorization: `Bearer ${token}` } : {},
);
const release = await answer.json();
if (answer.status !== 200) {
  say(false, "", `GitHub does not tell its newest release: ${answer.status} ${release.message}`);
} else {
  const names = release.assets.map((asset) => asset.name.toLowerCase());
  const server = names.filter((name) => name.startsWith("parties-server"));
  const client = names.filter((name) => !name.startsWith("parties-server"));
  const wanted = [
    ["Linux", client, /linux.*\.(appimage|deb|rpm)$/],
    ["Android", client, /\.apk$/],
    ["the server for Windows", server, /windows.*\.zip$/],
    ["the server for Debian and Ubuntu", server, /\.deb$/],
    ["the server for Fedora", server, /\.rpm$/],
  ];
  for (const [what, files, form] of wanted) {
    const file = files.find((name) => form.test(name));
    say(file, `${file}, for ${what}`, `The release ${release.tag_name}, the newest on GitHub, has no file for ${what}`);
  }
}
