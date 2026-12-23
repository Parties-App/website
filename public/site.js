// The page works without this file: then the video has the browser's own controls, and the first button leads to the list.
const SYSTEMS = [
  // The name in what the browser says of itself, the link in the list, and the name for people. Android also says "Linux".
  [/Windows NT/, "#windows", "Windows"],
  [/iPhone/, "#iphone", "iPhone"],
  [/Android/, "#android", "Android"],
  [/Linux/, "#linux", "Linux"],
];
// A Mac does not say which processor it has, so it goes to the list with both.
const [, id, name] = SYSTEMS.find(([sign]) => sign.test(navigator.userAgent)) ?? [];
const link = id && document.querySelector(id);
if (link?.href) {
  const first = document.querySelector(".button.main");
  first.href = link.href;
  first.textContent = `Download for ${name}`;
}

const video = document.querySelector(".window video");
const button = document.querySelector(".pause");

// What the visitor wants. Nothing moves by itself for those who asked for less motion or less data; the button still plays it.
let wanted = !matchMedia("(prefers-reduced-motion: reduce)").matches && !navigator.connection?.saveData;
let ready = document.readyState === "complete";
let inView = false;

function update() {
  button.textContent = wanted ? "Pause the video" : "Play the video";
  if (wanted && ready && inView) {
    video.play().catch((error) => {
      // The browser refuses to start it, for example to save the battery. A pause during loading is no refusal.
      if (error.name === "NotAllowedError") {
        wanted = false;
        update();
      }
    });
  } else {
    video.pause();
  }
}

// The picture under the video has the description, and the button is the control.
video.controls = false;
video.setAttribute("aria-hidden", "true");
button.hidden = false;
button.addEventListener("click", () => {
  wanted = !wanted;
  ready = true;
  update();
});

// The page comes first, then the video; and it rests while nobody can see it.
addEventListener("load", () => {
  ready = true;
  update();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  update();
}).observe(video);
