// What Cloudflare runs: the ways to the packages of the server, and the videos. wrangler.toml says which addresses come here.
import { server } from "./server.mjs";
import { video } from "./video.mjs";

export default {
  async fetch(request, env) {
    const path = new URL(request.url).pathname;
    if (path.startsWith("/server/")) {
      // Without an answer it is a wrong address, and the files have the page for that.
      return (await server(path)) ?? env.FILES.fetch(request);
    }
    return video(request, env);
  },
};
