// Canvas öğesini ve 2D çizim bağlamını al
const canvas = document.getElementById("gameCanvas");
const ctx = canvas.getContext("2d");

// Oyunla ilgili sabitler ve değişkenler
const BALL_RADIUS = 16;
const COLORS = ["red", "blue", "green", "yellow", "purple"];
const balls = [];
let ball = null;
let currentColor = COLORS[Math.floor(Math.random() * COLORS.length)];
let gameOver = false;
let score = 0;
const FINISH_LINE_Y = canvas.height - 80;

// Başlangıçta ekranda sabit duran topları yerleştir
function initGrid() {
  const spacing = BALL_RADIUS * 2;
  const cols = Math.floor(canvas.width / spacing);
  const rows = 8;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      balls.push({
        x: BALL_RADIUS + c * spacing,
        y: BALL_RADIUS + r * spacing,
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        radius: BALL_RADIUS
      });
    }
  }
}

// Kullanıcı tuval alanına tıkladığında yeni topu fırlat
canvas.addEventListener("click", (e) => {
  if (ball || gameOver) return;

  const rect = canvas.getBoundingClientRect();
  const targetX = e.clientX - rect.left;
  const targetY = e.clientY - rect.top;

  const dx = targetX - canvas.width / 2;
  const dy = targetY - canvas.height;
  const angle = Math.atan2(dy, dx);
  const speed = 6;

  ball = {
    x: canvas.width / 2,
    y: canvas.height - BALL_RADIUS,
    dx: Math.cos(angle) * speed,
    dy: Math.sin(angle) * speed,
    color: currentColor,
    radius: BALL_RADIUS
  };
});

// Atılan topu ekrana çiz ve hareket ettir
function drawShooterBall() {
  if (ball) {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = ball.color;
    ctx.fill();
    ctx.closePath();

    ball.x += ball.dx;
    ball.y += ball.dy;

    // Sağ ve sol duvarlara çarpınca yön değiştir
    if (ball.x <= ball.radius || ball.x >= canvas.width - ball.radius) {
      ball.dx *= -1;
    }

    // Her top için çarpışma kontrolü
    for (const b of balls) {
      const dist = Math.hypot(ball.x - b.x, ball.y - b.y);
      if (dist < ball.radius + b.radius) {
        placeBall();
        return;
      }
    }

    // Üst sınıra çarpma kontrolü
    if (ball.y <= ball.radius) {
      placeBall();
    }
  }
}

// Yeni topu yerleştir ve eşleşen topları kontrol et
function placeBall() {
  const snappedX = Math.round(ball.x / (BALL_RADIUS * 2)) * BALL_RADIUS * 2 + BALL_RADIUS;
  const snappedY = Math.round(ball.y / (BALL_RADIUS * 2)) * BALL_RADIUS * 2 + BALL_RADIUS;

  const newBall = {
    x: snappedX,
    y: snappedY,
    color: ball.color,
    radius: BALL_RADIUS
  };

  balls.push(newBall);

  // Aynı renkteki komşu topları bul
  const connected = findConnectedSameColorBalls(newBall);

  // 3 veya daha fazla top varsa yok et ve skor artır
  if (connected.length >= 3) {
    connected.forEach(b => {
      const index = balls.indexOf(b);
      if (index !== -1) balls.splice(index, 1);
    });
    score += connected.length * 10;
  }

  checkGameOver();
  currentColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  ball = null;
}

// Aynı renkte ve yakın komşu olan topları bulur
function findConnectedSameColorBalls(startBall) {
  const visited = new Set();
  const toCheck = [startBall];
  const connected = [];

  while (toCheck.length > 0) {
    const current = toCheck.pop();
    const key = `${current.x},${current.y}`;
    if (visited.has(key)) continue;

    visited.add(key);
    connected.push(current);

    for (const b of balls) {
      if (b === current || visited.has(`${b.x},${b.y}`)) continue;

      const dist = Math.hypot(b.x - current.x, b.y - current.y);
      if (dist <= BALL_RADIUS * 2.9 && b.color === current.color) {
        toCheck.push(b);
      }
    }
  }

  return connected;
}

// Tüm topları bir sıra aşağı kaydır
function shiftBallsDown() {
  for (const b of balls) {
    b.y += BALL_RADIUS * 2;
  }
  checkGameOver();
}

// Belirli aralıklarla topları aşağı kaydır
setInterval(() => {
  if (!gameOver) {
    shiftBallsDown();
  }
}, 20000); // 20 saniyede bir

// Oyun bitip bitmediğini kontrol et
function checkGameOver() {
  for (const b of balls) {
    if (b.y + BALL_RADIUS >= FINISH_LINE_Y) {
      gameOver = true;
      break;
    }
  }
}

// Fırlatıcıyı ve sonraki topu ekrana çizer
function drawLauncherPreview() {
  const centerX = canvas.width / 2;
  const centerY = canvas.height - BALL_RADIUS;

  // Fırlatıcı alt kısmı
  ctx.beginPath();
  ctx.arc(centerX, centerY + 20, BALL_RADIUS * 2, Math.PI, 2 * Math.PI);
  ctx.fillStyle = "#444";
  ctx.fill();
  ctx.closePath();

  // Fırlatılacak top
  ctx.beginPath();
  ctx.arc(centerX, centerY, BALL_RADIUS, 0, Math.PI * 2);
  ctx.fillStyle = currentColor;
  ctx.fill();
  ctx.closePath();

  // Bitme çizgisi
  ctx.beginPath();
  ctx.moveTo(0, FINISH_LINE_Y);
  ctx.lineTo(canvas.width, FINISH_LINE_Y);
  ctx.strokeStyle = "red";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.closePath();
}

// Mevcut topları ekrana çizer
function drawBalls() {
  balls.forEach(ball => {
    ctx.beginPath();
    ctx.arc(ball.x, ball.y, ball.radius, 0, Math.PI * 2);
    ctx.fillStyle = ball.color;
    ctx.fill();
    ctx.closePath();
  });
}

// Ana animasyon döngüsü
function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  drawBalls();
  drawShooterBall();
  drawLauncherPreview();

  // Skoru göster
  ctx.fillStyle = "black";
  ctx.font = "20px Arial";
  ctx.fillText("Skor: " + score, 10, 25);
  document.getElementById("scoreDisplay").innerText = "Skor: " + score;

  // Oyun bitti ekranı
  if (gameOver) {
    ctx.font = "bold 40px Arial";
    ctx.fillStyle = "red";
    ctx.textAlign = "center";
    ctx.fillText("💥 OYUN BİTTİ 💥", canvas.width / 2, canvas.height / 2);
    ctx.fillText("Skorun: " + score, canvas.width / 2, canvas.height / 2 + 50);
    return;
  }

  // Animasyonu tekrar çağır
  requestAnimationFrame(animate);
}

// Yeniden başlat butonuna tıklanınca oyunu sıfırla
document.getElementById("restartBtn").addEventListener("click", () => {
  balls.length = 0;
  ball = null;
  score = 0;
  gameOver = false;
  currentColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  initGrid();
  animate(); // ✅ yeniden başlatınca animasyonu tetikle
});

// Oyun başlatılırken ızgarayı başlat ve animasyonu başlat
initGrid();
animate();
