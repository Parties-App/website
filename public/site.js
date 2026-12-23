// The page works without this file: then the video has the browser's own controls, and the first button leads to the list.
if (/Windows NT/.test(navigator.userAgent)) {
  const first = document.querySelector(".button.main");
  first.href = document.querySelector("#windows").href;
  first.textContent = "Download for Windows";
}

const video = document.querySelector("video.window");
const button = document.querySelector(".pause");

// With reduced motion the video has no source that matches, so there is nothing to pause.
if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
  video.controls = false;
} else {
  video.controls = false;
  button.hidden = false;
  button.addEventListener("click", () => (video.paused ? video.play() : video.pause()));
  const name = () => {
    button.textContent = video.paused ? "Play the video" : "Pause the video";
  };
  video.addEventListener("play", name);
  video.addEventListener("pause", name);
  name();
}
