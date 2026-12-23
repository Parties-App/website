// Safari plays a video only when the host answers requests for a part of the file. Cloudflare answers those for its static
// files with the whole file, so the videos come through here.

/** The first and the last byte asked for; null for the whole file, false for a part that is not there. */
export function part(header, size) {
  const [, first, last] = /^bytes=(\d*)-(\d*)$/.exec(header ?? "") ?? [];
  if (!first && !last) {
    return null;
  }
  // "-500" is the last 500 bytes.
  const from = first ? Number(first) : Math.max(size - Number(last), 0);
  const to = first && last ? Math.min(Number(last), size - 1) : size - 1;
  if (first && last && Number(last) < Number(first)) {
    return null;
  }
  return from <= to ? [from, to] : false;
}

export default {
  async fetch(request, env) {
    const asked = request.headers.get("Range");
    const file = await env.FILES.fetch(request);
    if (file.status !== 200) {
      return file;
    }
    const headers = new Headers(file.headers);
    headers.set("Accept-Ranges", "bytes");
    // The visitor holds a part of another version of the file: then it has to be the whole new one.
    const held = request.headers.get("If-Range");
    if (!asked || request.method !== "GET" || (held && held !== headers.get("ETag"))) {
      return new Response(file.body, { status: 200, headers });
    }
    const bytes = await file.arrayBuffer();
    const range = part(asked, bytes.byteLength);
    if (range === null) {
      return new Response(bytes, { status: 200, headers });
    }
    if (range === false) {
      headers.set("Content-Range", `bytes */${bytes.byteLength}`);
      headers.delete("Content-Length");
      return new Response(null, { status: 416, headers });
    }
    const [from, to] = range;
    headers.set("Content-Range", `bytes ${from}-${to}/${bytes.byteLength}`);
    headers.set("Content-Length", String(to - from + 1));
    return new Response(bytes.slice(from, to + 1), { status: 206, headers });
  },
};
