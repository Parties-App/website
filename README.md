# The website of Parties

The page at `parties.app`: one static page that shows [Parties](https://github.com/Parties-App/parties) and hands out
the downloads. HTML, one style sheet, one font and a short script. It asks no other server for anything.

| Folder | What is in it |
|---|---|
| `public/` | What is published, and nothing else |
| `design/` | The design, in Mazok: `parties-site.mazok`. The directions that were not taken are in `directions.mazok` and `directions/` |
| `host/` | The few lines that serve the video at Cloudflare, and the looks at the site before and after it is published |
| `film/` | What the made-up game, the faces, the phone pictures and the cut of the video were made with |

## Look at it

Open `public/index.html`, or:

```sh
python -m http.server 8000 --directory public
```

## Change it

The design comes first: change it in Mazok, at 1440 and 390 wide, then the page, and compare the two. There is nothing to
build. With [Node](https://nodejs.org) 24, `npm ci` and `npm run check` do what GitHub does on every change.

- **Downloads.** The links of the application lead to Depot, `https://depot.parties.app/client/stable/latest/<system>`,
  which always answers with the newest release, so they stay as they are from one version to the next. Linux, Android and
  the server lead to the releases on GitHub, "Host a server" to `docs/self-hosting.md` of Parties. The script gives the first
  button the link of the visitor's own system; on a Mac, which does not tell its processor, it leads to the list.
- **The iPhone** has been in the App Store since 30 December 2026. The link names no country, so that the store opens the
  visitor's own. The application is not in the store of France yet, and it needs iOS 26.
- **Without the script** the page is whole, and the video has the browser's own controls. **With reduced motion**, or when the
  visitor saves data, nothing moves until they press "Play the video".
- **Pictures.** Replace the WebP without a number in its name, then `python film/pictures.py public/media` makes the smaller
  and the AVIF ones. The host lets browsers keep a picture for a month, so a new one shows sooner under a new name.
- **The video** loads after the page: AV1 where the browser plays it, H.264 elsewhere, and 960 wide on a phone. From
  `parties.mp4`: `-c:v libsvtav1 -preset 5 -crf 52 -g 150 -pix_fmt yuv420p10le` for `parties-av1.mp4`; with
  `-vf scale=960:600:flags=lanczos`, `-crf 50` for `parties-960-av1.mp4` and `-c:v libx264 -preset slower -crf 28` for
  `parties-960.mp4`; all with `-an -movflags +faststart`.
- **Sizes of text** are in `rem` and the breakpoints in `em`, so the page follows the text size set in the browser.
- **For search engines** there are the description and the JSON-LD in the head, `robots.txt` and `sitemap.xml` (put the new
  date there after a change). `404.html` answers wrong addresses, and `_headers` has the security headers and the caching for
  Cloudflare or Netlify; another host needs them in its own form.
- **Everybody can use it:** the goal is WCAG 2.2, level AA. Keep a description on every picture, the pause button of the video,
  a contrast of 4.5 to 1 for text on the washes, and the page usable at 320 pixels and by keyboard alone.
- **The privacy policy**, `public/privacy.html`, says what `docs/app-store/privacy-policy.md` of Parties says, which is the
  source: change it there first, then here, with the new date on both and in `sitemap.xml`. The source has `[NAME]`
  where the page names the publisher, because Parties keeps names of people out of its repository. A gap like that on a page
  fails the checks, so it cannot be deployed.
- **The mark** is the one in the title bar of the window: "confetti" of Phosphor Icons (MIT), on the accent of the light
  Night. The colours of the page are those of the same light.
- **The window** in the video and the pictures is the real one, `crates/parties-ui/examples/glass_shell.rs` of Parties, with
  made-up people and a made-up game. The video was recorded frame by frame, and `film/cut.py` drew the pointer. The change to the
  example that directs the recording is not here, nor are the frames and the font of the game, so `film/` alone does not make
  the video again.
- **The phone pictures are the real screens**, those of the pictures in the App Store: `room.webp` and `chat.webp` in
  `film/phone/` were drawn by the example `phone_shell` of Parties, and `screen.html` there puts the clock and the bar of
  the phone over them. When the screens change, take new ones.

## Put it online

The site is a Worker of Cloudflare, `wrangler.toml`, in the account that has the domain `parties.app`. `npm run dev` shows it
as Cloudflare will, without sending anything there.

Once, by hand:

1. **The token.** At Cloudflare: My Profile → API Tokens → Create Token → the template "Edit Cloudflare Workers", for the one
   account and the one zone `parties.app`. A token of its own for the website can be taken back without stopping Depot.
2. **The environment.** At GitHub, in this repository: Settings → Environments → New environment, `cloudflare`, with exactly
   this name. "Deployment branches and tags": "Selected branches and tags", `main` alone. Its secrets:
   `CLOUDFLARE_API_TOKEN`, and `CLOUDFLARE_ACCOUNT_ID`, which the dashboard shows under Workers & Pages.
3. **The domain.** Under DNS there must be no record of the name `parties.app` itself of the type A, AAAA or CNAME: the
   deployment makes one, and in a workflow it replaces an old one without asking.

Then, and after every change that should go out: Actions → **Deploy** → Run workflow, on `main`. The run checks the site,
refuses while a download of the page is missing, publishes, and looks at `parties.app` from outside. To go back to the
version before: `npx wrangler login`, `npx wrangler rollback`, and take the commit back on `main`.

- **The code** is for two things, and everything else is served without it. The videos go through `host/video.mjs`, because
  Cloudflare does not answer requests for a part of a static file, and Safari plays no video without. The downloads of the
  server go through `host/server.mjs`, which looks up the newest release on GitHub, because the version is in the file names.
- **Search engines** learn of the site sooner when `https://parties.app/sitemap.xml` is entered in Google Search Console and
  Bing Webmaster Tools, once it is online.

## Before it goes online

- [x] The application comes from the channel `beta` of Depot: `/client/beta/latest/<system>` always leads to its newest
      installer, so a release needs no change here.
- [x] The packages of the server are in the releases of Parties, with the client; Depot has none. `host/server.mjs` leads
      `/server/beta/latest/<package>` to the newest one, so a release needs no change here either.
- [x] The phone pictures are the real screens, and the foot of the page no longer calls them a preview.
- [x] The address is `parties.app`; if not, change `canonical`, the `og:` lines and the JSON-LD
      in the head of the page, `robots.txt` and `sitemap.xml`.
- [x] `support@parties.app`, in the foot and in the privacy policy, receives mail: a test mail arrived on 27 December 2026.
- [x] The privacy policy has the day it went online: 27 December 2026.
- [x] The three steps of "Put it online" are done.

## When something comes out

- **The first stable version:** in `public/index.html`, `beta` becomes `stable` in the links of Depot and of `/server/`, and
  "(Beta)" goes from the heading over them.
- **Linux or Android:** its "Soon" in the list becomes a link to its package. Add the site of a new link to
  `host/downloads.mjs`. The line under the first buttons, the text over the phones, the two descriptions and
  `operatingSystem` in the head name the systems, too.

## Licence

[MIT](LICENSE). The font, Familjen Grotesk, is under the [Open Font License](public/fonts/OFL.txt); the mark is from Phosphor
Icons, under [MIT](public/media/phosphor-licence.txt).
