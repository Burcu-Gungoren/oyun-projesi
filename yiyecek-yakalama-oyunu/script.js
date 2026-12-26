// HTML öğelerine erişim
const game = document.getElementById("game");
let player = document.getElementById("player");
const scoreSpan = document.getElementById("score");
const livesSpan = document.getElementById("lives");
const restartBtn = document.getElementById("restartBtn");
const gameOverMessage = document.getElementById("gameOverMessage");
const finalScoreSpan = document.getElementById("finalScore");

// oyun durumu değişkenleri
let score = 0;
let playerX = 275;
let failCount = 0;
const maxFails = 3;
let gameInterval;
let activeFoods = []; //düşmekte olan yiyecekleri takip etmek için

//yiyecekler ve puanları
const foodItems = [
  { name: "elma", emoji: "🍎", point: 1 },
  { name: "çilek", emoji: "🍓", point: 2 },
  { name: "muz", emoji: "🍌", point: 3 },
  { name: "ananas", emoji: "🍍", point: 4 },
  { name: "pizza", emoji: "🍕", point: 5 },
  { name: "bomba", emoji: "💣", point: 0 }//bomba oyun bitirici
];

//Tuş kontrolleri için değişkenler
let leftPressed = false;
let rightPressed = false;

//Klavye kullanımı ile yön kontrolü
document.addEventListener("keydown", e => {
  if (e.key === "ArrowLeft") leftPressed = true;
  if (e.key === "ArrowRight") rightPressed = true;
});
document.addEventListener("keyup", e => {
  if (e.key === "ArrowLeft") leftPressed = false;
  if (e.key === "ArrowRight") rightPressed = false;
});

//sepeti sürekli hareket ettiren fonksiyon
function movePlayer() {
  if (leftPressed && playerX > 0) playerX -= 5;
  if (rightPressed && playerX < 540) playerX += 5;
  player.style.left = playerX + "px";
  requestAnimationFrame(movePlayer);
}

movePlayer();//ilk çağrı

// Yeni bir yiyecek oluşturur ve düşmesini başlatır
function createFood() {
  const foodData = foodItems[Math.floor(Math.random() * foodItems.length)];
  const food = document.createElement("div");
  food.classList.add("food");
  food.style.left = Math.floor(Math.random() * 570) + "px";
  food.style.top = "0px";
  food.textContent = foodData.emoji;
  food.dataset.type = foodData.name;
  food.dataset.point = foodData.point;
  game.appendChild(food);

  // Yiyecek düşme hareketi
  let fallInterval = setInterval(() => {
    const top = parseInt(food.style.top);
    food.style.top = top + 5 + "px";

    const foodLeft = parseInt(food.style.left);
    const foodTop = parseInt(food.style.top);
    const playerLeft = playerX;
    const playerRight = playerX + 60;

     // Oyuncu yiyeceği yakaladı mı?
    if (foodTop > 550 && foodLeft + 30 > playerLeft && foodLeft < playerRight) {
      game.removeChild(food);
      clearInterval(fallInterval);
      activeFoods = activeFoods.filter(obj => obj.interval !== fallInterval);

      if (food.dataset.type === "bomba") {
        stopGame("💥 Bombaya yakalandın!");
      } else {
        score += parseInt(food.dataset.point);
        scoreSpan.textContent = score;
      }

// Yiyecek yere düştü ama toplanmadıysa
    } else if (foodTop > 580) {
      game.removeChild(food);
      clearInterval(fallInterval);
      activeFoods = activeFoods.filter(obj => obj.interval !== fallInterval);

      if (food.dataset.type !== "bomba") {
        failCount++;
        const remainingLives = maxFails - failCount;
        livesSpan.textContent = remainingLives;

        if (remainingLives <= 0) {
          stopGame("😢 3 yiyecek kaçırdın!");
        }
      }
    }
  }, 30);

  // Hareket eden yiyeceği listeye ekle
  activeFoods.push({ element: food, interval: fallInterval });
}

// Oyunu başlatan fonksiyon
function startGame() {
  clearInterval(gameInterval);
  activeFoods.forEach(({ interval }) => clearInterval(interval));
  activeFoods = [];

  score = 0;
  failCount = 0;
  scoreSpan.textContent = score;
  livesSpan.textContent = maxFails;
  playerX = 275;

// Oyuncu nesnesini yeniden oluştur
  game.innerHTML = '<div id="player"></div>';
  player = document.getElementById("player");
  player.style.left = playerX + "px";

  gameOverMessage.style.display = "none";
  gameInterval = setInterval(createFood, 1000);
}

// Oyunu durduran ve sonucu gösteren fonksiyon
function stopGame(message) {
  clearInterval(gameInterval);
  activeFoods.forEach(({ interval }) => clearInterval(interval));
  activeFoods = [];

  finalScoreSpan.textContent = score;
  gameOverMessage.innerHTML = `${message}<br/>💀 Oyun Bitti! Skorunuz: <span id="finalScore">${score}</span>`;
  gameOverMessage.style.display = "block";
}
// Buton olayları
restartBtn.addEventListener("click", startGame);
// Sayfa yüklendiğinde otomatik başlat
window.onload = startGame;
