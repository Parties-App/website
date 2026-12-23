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
  server lead to the releases on GitHub. On Windows the script lets the first button download at once; everywhere else it
  leads to the list.
- **Without the script** the page is whole, and the video has the browser's own controls. **With reduced motion** the
  video stays a still picture.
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
- [ ] The packages of the server are on the releases page of Parties. Its workflow builds them and publishes them nowhere yet.
- [ ] Captures of the real phone version take the place of `phone-room.webp` and `phone-chat.webp`, and the foot of the page
      no longer calls them a preview.
- [ ] iPhone: a link in place of "Coming soon", when there is one.
- [ ] The address is `parties.app`; if not, change `canonical` and the `og:` lines in the head of the page.

## Licence

[MIT](LICENSE). The font, Familjen Grotesk, is under the [Open Font License](public/fonts/OFL.txt); the mark is from Phosphor
Icons, under [MIT](public/media/phosphor-licence.txt).
