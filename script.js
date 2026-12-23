// ===== EDIT THIS PART =====
const title = "Our Story";
const startDate = "2025-01-01"; // year-month-day you got together
const songFile = "";            // e.g. "song.mp3" (put it next to index.html)
const letter = "Happy new year, my love.\nHere's to many more.";
const memories = [
  { file: "1.jpg", title: "Where it began", text: "write something here" },
  { file: "2.jpg", title: "That one day", text: "write something here" },
  { file: "3.jpg", title: "Us", text: "write something here" },
];
// ==========================

const $ = id => document.getElementById(id);
const make = (tag, props) => Object.assign(document.createElement(tag), props);
$("title").textContent = title;
$("letter").textContent = letter;

function tick() {
  let s = Math.max(0, Math.floor((Date.now() - new Date(startDate + "T00:00:00")) / 1000));
  const parts = { days: Math.floor(s / 86400), hours: Math.floor(s / 3600) % 24, min: Math.floor(s / 60) % 60, sec: s % 60 };
  $("timer").replaceChildren(...Object.entries(parts).map(([name, value]) => {
    const box = make("span");
    box.append(make("b", { textContent: value }), name);
    return box;
  }));
}
tick();
setInterval(tick, 1000);

let loop = [];
while (memories.length && loop.length < 8) loop = loop.concat(memories);
[...loop, ...loop].forEach(m => $("track").append(make("img", { src: "photos/" + m.file, alt: "" })));

const seen = new IntersectionObserver(items =>
  items.forEach(i => i.isIntersecting && i.target.classList.add("on")), { threshold: 0.2 });
memories.forEach(m => {
  const card = make("article");
  card.append(make("img", { src: "photos/" + m.file, alt: m.title }),
    make("h2", { textContent: m.title }), make("p", { textContent: m.text }));
  $("story").append(card);
  seen.observe(card);
});

const song = $("song"), player = $("player");
if (songFile) { song.src = songFile; player.hidden = false; }
song.onplay = () => (player.textContent = "❚❚ pause");
song.onpause = () => (player.textContent = "♫ play");
const play = () => song.play().catch(() => {});
player.onclick = () => (song.paused ? play() : song.pause());
$("open").onclick = () => { $("cover").classList.add("gone"); if (songFile) play(); };

setInterval(() => {
  const heart = make("i", { textContent: "♥" });
  heart.style.left = Math.random() * 100 + "%";
  heart.style.fontSize = 10 + Math.random() * 20 + "px";
  heart.style.animationDuration = 6 + Math.random() * 6 + "s";
  heart.onanimationend = () => heart.remove();
  if (!document.hidden) $("hearts").append(heart);
}, 700);
