// --- PHÁO HOA ---
const canvas = document.getElementById('fireworks');
const ctx = canvas.getContext('2d');
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let particles = [];

function random(min, max) {
  return Math.random() * (max - min) + min;
}

function createFirework(x, y) {
  const count = 60;
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count;
    const speed = random(2, 5);
    particles.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      alpha: 1,
      color: `hsl(${random(0, 360)}, 100%, 60%)`
    });
  }
}

function updateFireworks() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles.forEach((p, i) => {
    p.x += p.vx;
    p.y += p.vy;
    p.alpha -= 0.015;
    p.vy += 0.05;
    if (p.alpha <= 0) particles.splice(i, 1);
    ctx.globalAlpha = p.alpha;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(updateFireworks);
}

// Bắn pháo hoa ngẫu nhiên
setInterval(() => {
  createFirework(random(0, canvas.width), random(0, canvas.height / 2));
}, 800);

updateFireworks();

// --- BONG BÓNG ---
const bubbleCanvas = document.getElementById('bubbles');
const btx = bubbleCanvas.getContext('2d');
bubbleCanvas.width = window.innerWidth;
bubbleCanvas.height = window.innerHeight;

let bubbles = [];

function createBubble() {
  bubbles.push({
    x: random(0, bubbleCanvas.width),
    y: bubbleCanvas.height + 20,
    radius: random(10, 30),
    speed: random(0.5, 2),
    alpha: random(0.4, 0.8)
  });
}

function updateBubbles() {
  btx.clearRect(0, 0, bubbleCanvas.width, bubbleCanvas.height);
  bubbles.forEach((b, i) => {
    b.y -= b.speed;
    btx.globalAlpha = b.alpha;
    btx.fillStyle = 'rgba(173, 216, 230, 0.8)';
    btx.beginPath();
    btx.arc(b.x, b.y, b.radius, 0, Math.PI * 2);
    btx.fill();

    if (b.y + b.radius < 0) bubbles.splice(i, 1);
  });
  requestAnimationFrame(updateBubbles);
}

setInterval(createBubble, 300);
updateBubbles();

// --- NHẠC ---
// --- NHẠC ---
const song = document.getElementById("birthdaySong");
document.body.addEventListener("click", () => {
  song.play();
});
// Không cần code thêm vì nhạc sẽ tự động phát với autoplay trong HTML