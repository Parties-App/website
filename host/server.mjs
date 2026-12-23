// The newest packages of the server. Their names have the version in them, so a page cannot link to them for good: it links to
// /server/<channel>/latest/<package>, in the form of Depot, and this finds the way.
const REPOSITORY = "https://github.com/Parties-App/parties";
export const RELEASES = `${REPOSITORY}/releases`;
const PACKAGES = {
  "windows-x86_64": "windows-x86_64.zip",
  "debian-x86_64": "linux-x86_64.deb",
  "debian-arm64": "linux-arm64.deb",
  "fedora-x86_64": "linux-x86_64.rpm",
  "fedora-arm64": "linux-arm64.rpm",
};
const CHANNELS = {
  stable: (version) => !version.includes("-"),
  beta: () => true,
};
// How many releases to try: one may be there before its packages, or be of version 1, which had other names.
const TRIES = 3;
const KEPT_SECONDS = 900;

const ask = (address, method) =>
  fetch(address, {
    method,
    headers: { "User-Agent": "parties-website" },
    redirect: "manual",
    signal: AbortSignal.timeout(5_000),
    cf: { cacheEverything: true, cacheTtlByStatus: { "200-399": KEPT_SECONDS, "400-599": 0 } },
  });

/** The address of the package in the newest release that has it; null when there is none, or GitHub does not answer. */
async function newest(channel, ending) {
  // The feed, and not the API: that one counts requests by address, and many share the addresses of Cloudflare.
  const feed = await ask(`${RELEASES}.atom`, "GET");
  if (feed.status !== 200) {
    return null;
  }
  const versions = [...(await feed.text()).matchAll(/\/releases\/tag\/v(\d[\w.-]*)"/g)].map((found) => found[1]);
  for (const version of versions.filter(CHANNELS[channel]).slice(0, TRIES)) {
    const address = `${RELEASES}/download/v${version}/parties-server-${version}-${ending}`;
    // GitHub sends on to the file when it is there.
    if ((await ask(address, "HEAD")).status === 302) {
      return address;
    }
  }
  return null;
}

/** The way to a package, or null for an address that is none of ours. */
export async function server(path) {
  const [, channel, name] = /^\/server\/([a-z]+)\/latest\/([a-z0-9_-]+)$/.exec(path) ?? [];
  if (!Object.hasOwn(CHANNELS, channel ?? "") || !Object.hasOwn(PACKAGES, name ?? "")) {
    return null;
  }
  const address = await newest(channel, PACKAGES[name]).catch(() => null);
  // Nobody is left with an error: the releases have every package, too.
  return new Response(null, {
    status: 302,
    headers: {
      Location: address ?? RELEASES,
      "Cache-Control": address ? `public, max-age=${KEPT_SECONDS}` : "no-store",
    },
  });
}
