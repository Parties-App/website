# The website of Parties

The page at `parties.app`: one static page that shows [Parties](https://github.com/Parties-App/parties) and hands out
the downloads. HTML, one style sheet, one font and a short script. It asks no other server for anything.

| Folder | What is in it |
|---|---|
| `public/` | What is published, and nothing else |
| `design/` | The design, in Mazok: `parties-site.mazok`. The directions that were not taken are in `directions.mazok` and `directions/` |
| `film/` | What the made-up game, the faces, the phone pictures and the cut of the video were made with |

## Look at it

Open `public/index.html`, or:

```sh
python -m http.server 8000 --directory public
```

## Change it

The design comes first: change it in Mazok, at 1440 and 390 wide, then the page, and compare the two. There is nothing to
build.

- **Downloads.** The links of the application lead to Depot, `https://depot.parties.app/client/stable/latest/<system>`,
  which always answers with the newest release, so they stay as they are from one version to the next. The links of the
  server lead to the releases on GitHub, and "Host a server" to
  `docs/self-hosting.md` of Parties. On Windows the script lets the first button download at once; everywhere else it
  leads to the list.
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
- **The mark** is the one in the title bar of the window: "confetti" of Phosphor Icons (MIT), on the accent of the light
  Night. The colours of the page are those of the same light.
- **The window** in the video and the pictures is the real one, `crates/parties-ui/examples/glass_shell.rs` of Parties, with
  made-up people and a made-up game. The video was recorded frame by frame, and `film/cut.py` drew the pointer. The change to the
  example that directs the recording is not here, nor are the frames and the font of the game, so `film/` alone does not make
  the video again.
- **The phone pictures are drawings** (`film/phone/`), not captures.

## Before it goes online

- [ ] The channel `stable` of Depot has its first release. Depot answers since 2026-12-23, but until then the three links of
      the application lead to an error.
- [ ] The packages of the server are on the releases page of Parties. They come with the client, in one release, from
      2.0.0-beta.2 on.
- [ ] Captures of the real phone version take the place of `phone-room.webp` and `phone-chat.webp` (then run `film/pictures.py`), and the foot of the page
      no longer calls them a preview.
- [ ] iPhone: a link in place of "Coming soon", when there is one.
- [ ] The address is `parties.app`; if not, change `canonical`, the `og:` lines and the JSON-LD
      in the head of the page, `robots.txt` and `sitemap.xml`.
- [ ] The host serves `404.html` with the status 404, and the headers of `_headers`.

## Licence

[MIT](LICENSE). The font, Familjen Grotesk, is under the [Open Font License](public/fonts/OFL.txt); the mark is from Phosphor
Icons, under [MIT](public/media/phosphor-licence.txt).
