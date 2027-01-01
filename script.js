const months = [
  ["January", "Begin softly. A small start is still a start."],
  ["February", "Tell someone they matter to you."],
  ["March", "Plant something, even if it is only an idea."],
  ["April", "Forgive an old mistake, especially your own."],
  ["May", "Learn one thing just because it delights you."],
  ["June", "Rest is part of the work."],
  ["July", "Dance in the rain at least once."],
  ["August", "Be brave enough to ask for help."],
  ["September", "Thank a teacher, a friend or a parent."],
  ["October", "Let go of what weighs you down."],
  ["November", "Count your blessings out loud."],
  ["December", "Look back kindly. See how far you came."]
];

document.getElementById("months").innerHTML = months
  .map(([m, t]) => `<article><h3>${m}</h3><p>${t}</p></article>`)
  .join("");

// Wish lanterns
const box = document.getElementById("wishBox");
function release() {
  const lantern = document.createElement("div");
  lantern.className = "lantern";
  lantern.textContent = box.value.trim() || "Peace and joy";
  lantern.style.left = 10 + Math.random() * 60 + "vw";
  document.body.appendChild(lantern);
  box.value = "";
  setTimeout(() => lantern.remove(), 11000);
}
document.getElementById("send").addEventListener("click", release);
box.addEventListener("keydown", e => { if (e.key === "Enter") release(); });

// Stars and fireworks
const canvas = document.getElementById("sky");
const ctx = canvas.getContext("2d");
let stars = [], sparks = [];

function resize() {
  canvas.width = innerWidth;
  canvas.height = innerHeight;
  stars = Array.from({ length: 150 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    r: Math.random() * 1.5,
    phase: Math.random() * 6
  }));
}
addEventListener("resize", resize);
resize();

function dot(x, y, r, color) {
  ctx.fillStyle = color;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fill();
}

function firework() {
  const x = Math.random() * canvas.width;
  const y = Math.random() * canvas.height * 0.5;
  const hue = [40, 330, 200, 280][Math.floor(Math.random() * 4)];
  for (let i = 0; i < 80; i++) {
    const a = (i / 80) * Math.PI * 2;
    const s = 1 + Math.random() * 2.5;
    sparks.push({ x, y, hue, life: 1, vx: Math.cos(a) * s, vy: Math.sin(a) * s });
  }
}

function animate(time) {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  for (const s of stars)
    dot(s.x, s.y, s.r, `rgba(255,255,255,${0.5 + 0.5 * Math.sin(time / 700 + s.phase)})`);
  sparks = sparks.filter(p => p.life > 0);
  for (const p of sparks) {
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.02;
    p.life -= 0.01;
    dot(p.x, p.y, 2, `hsla(${p.hue},100%,75%,${Math.max(p.life, 0)})`);
  }
  requestAnimationFrame(animate);
}
requestAnimationFrame(animate);

if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  setInterval(firework, 2200);
}