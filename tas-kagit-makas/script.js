// GAME - Oyunla ilgili değişkenler ve fonksiyonlar

let playerScore = 0 // Oyuncunun skoru
let computerScore = 0 // Bilgisayarın skoru
let roundWinner = '' // Her turun kazananı

// Bir tur oynatır ve kazananı belirler
function playRound(playerSelection, computerSelection) {
  if (playerSelection === computerSelection) {
    roundWinner = 'tie' // Beraberlik durumu
  }
  // Oyuncunun kazandığı durumlar
  if (
    (playerSelection === 'ROCK' && computerSelection === 'SCISSORS') ||
    (playerSelection === 'SCISSORS' && computerSelection === 'PAPER') ||
    (playerSelection === 'PAPER' && computerSelection === 'ROCK')
  ) {
    playerScore++ // Oyuncuya 1 puan eklenir
    roundWinner = 'player'
  }
  // Bilgisayarın kazandığı durumlar
  if (
    (computerSelection === 'ROCK' && playerSelection === 'SCISSORS') ||
    (computerSelection === 'SCISSORS' && playerSelection === 'PAPER') ||
    (computerSelection === 'PAPER' && playerSelection === 'ROCK')
  ) {
    computerScore++ // Bilgisayara 1 puan eklenir
    roundWinner = 'computer'
  }
  updateScoreMessage(roundWinner, playerSelection, computerSelection)
}

// Bilgisayar için rastgele bir seçim üretir
function getRandomChoice() {
  let randomNumber = Math.floor(Math.random() * 3) // 0, 1 veya 2 üretir
  switch (randomNumber) {
    case 0:
      return 'ROCK'
    case 1:
      return 'PAPER'
    case 2:
      return 'SCISSORS'
  }
}

// Oyunun bitip bitmediğini kontrol eder
function isGameOver() {
  return playerScore === 5 || computerScore === 5
}

// UI - Kullanıcı arayüzü ile ilgili değişkenler ve olaylar

const scoreInfo = document.getElementById('scoreInfo')
const scoreMessage = document.getElementById('scoreMessage')
const playerScorePara = document.getElementById('playerScore')
const computerScorePara = document.getElementById('computerScore')
const playerSign = document.getElementById('playerSign')
const computerSign = document.getElementById('computerSign')
const rockBtn = document.getElementById('rockBtn')
const paperBtn = document.getElementById('paperBtn')
const scissorsBtn = document.getElementById('scissorsBtn')
const endgameModal = document.getElementById('endgameModal')
const endgameMsg = document.getElementById('endgameMsg')
const overlay = document.getElementById('overlay')
const restartBtn = document.getElementById('restartBtn')

// Taş, Kağıt, Makas butonları için tıklama olayları
rockBtn.addEventListener('click', () => handleClick('ROCK'))
paperBtn.addEventListener('click', () => handleClick('PAPER'))
scissorsBtn.addEventListener('click', () => handleClick('SCISSORS'))

// Yeniden başlatma ve modal kapatma olayları
restartBtn.addEventListener('click', restartGame)
overlay.addEventListener('click', closeEndgameModal)

// Her tıklamada oyun sürecini kontrol eden fonksiyon
function handleClick(playerSelection) {
  if (isGameOver()) {
    openEndgameModal()
    return
  }

  const computerSelection = getRandomChoice() // Bilgisayarın seçimi
  playRound(playerSelection, computerSelection) // Tur oynatılır
  updateChoices(playerSelection, computerSelection) // Seçimler güncellenir
  updateScore() // Skorlar güncellenir

  if (isGameOver()) {
    openEndgameModal()
    setFinalMessage() // Oyun bittiğinde mesaj gösterilir
  }
}

// Oyuncu ve bilgisayarın seçimini görsel olarak günceller
function updateChoices(playerSelection, computerSelection) {
  switch (playerSelection) {
    case 'ROCK':
      playerSign.textContent = '✊'
      break
    case 'PAPER':
      playerSign.textContent = '✋'
      break
    case 'SCISSORS':
      playerSign.textContent = '✌'
      break
  }

  switch (computerSelection) {
    case 'ROCK':
      computerSign.textContent = '✊'
      break
    case 'PAPER':
      computerSign.textContent = '✋'
      break
    case 'SCISSORS':
      computerSign.textContent = '✌'
      break
  }
}

// Skor bilgisini ekranda günceller
function updateScore() {
  if (roundWinner === 'tie') {
    scoreInfo.textContent = "It's a tie!" // Beraberlik mesajı
  } else if (roundWinner === 'player') {
    scoreInfo.textContent = 'You won!' // Oyuncu kazandı
  } else if (roundWinner === 'computer') {
    scoreInfo.textContent = 'You lost!' // Bilgisayar kazandı
  }

  // Güncel skorların gösterilmesi
  playerScorePara.textContent = `Player: ${playerScore}`
  computerScorePara.textContent = `Computer: ${computerScore}`
}

// Her tur sonrası bilgilendirme mesajını günceller
function updateScoreMessage(winner, playerSelection, computerSelection) {
  if (winner === 'player') {
    scoreMessage.textContent = `${capitalizeFirstLetter(
      playerSelection
    )} beats ${computerSelection.toLowerCase()}`
    return
  }
  if (winner === 'computer') {
    scoreMessage.textContent = `${capitalizeFirstLetter(
      playerSelection
    )} is beaten by ${computerSelection.toLowerCase()}`
    return
  }

  scoreMessage.textContent = `${capitalizeFirstLetter(
    playerSelection
  )} ties with ${computerSelection.toLowerCase()}`
}

// Metnin ilk harfini büyük yapar
function capitalizeFirstLetter(string) {
  return string.charAt(0).toUpperCase() + string.slice(1).toLowerCase()
}

// Oyun bitince modal penceresini açar
function openEndgameModal() {
  endgameModal.classList.add('active')
  overlay.classList.add('active')
}

// Modal penceresini kapatır
function closeEndgameModal() {
  endgameModal.classList.remove('active')
  overlay.classList.remove('active')
}

// Oyunun bitiş mesajını belirler
function setFinalMessage() {
  return playerScore > computerScore
    ? (endgameMsg.textContent = 'You won!')
    : (endgameMsg.textContent = 'You lost...')
}

// Oyunu sıfırdan başlatır
function restartGame() {
  playerScore = 0
  computerScore = 0
  scoreInfo.textContent = 'Choose your weapon'
  scoreMessage.textContent = 'First to score 5 points wins the game'
  playerScorePara.textContent = 'Player: 0'
  computerScorePara.textContent = 'Computer: 0'
  playerSign.textContent = '❔'
  computerSign.textContent = '❔'
  endgameModal.classList.remove('active')
  overlay.classList.remove('active')
}
