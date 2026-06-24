const holes = document.querySelectorAll(".hole");
const scoreText = document.getElementById("score");
const highScoreText = document.getElementById("highScore");
const timeText = document.getElementById("time");
const startBtn = document.getElementById("startBtn");
const restartBtn = document.getElementById("restartBtn");
const message = document.getElementById("message");

const endModal = document.getElementById("endModal");
const finalScore = document.getElementById("finalScore");
const finalHighScore = document.getElementById("finalHighScore");

let score = 0;
let time = 30;
let isPlaying = false;
let gameTimer = null;
let moleTimer = null;

let highScore = localStorage.getItem("whackMasterHighScore") || 0;
highScoreText.textContent = highScore;

function playHitSound(type = "normal") {
  const audioCtx = new AudioContext();
  const oscillator = audioCtx.createOscillator();
  const gainNode = audioCtx.createGain();

  oscillator.connect(gainNode);
  gainNode.connect(audioCtx.destination);

  oscillator.type = "square";
  oscillator.frequency.value = type === "gold" ? 900 : 520;

  gainNode.gain.setValueAtTime(0.18, audioCtx.currentTime);
  gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 0.13);

  oscillator.start();
  oscillator.stop(audioCtx.currentTime + 0.13);
}

function clearHoles() {
  holes.forEach((hole) => {
    hole.classList.remove("mole");
    hole.classList.remove("gold");
  });
}

function showMole() {
  if (!isPlaying) return;

  clearHoles();

  const randomIndex = Math.floor(Math.random() * holes.length);
  const hole = holes[randomIndex];

  const isGold = Math.random() < 0.15;

  if (isGold) {
    hole.classList.add("gold");
    message.textContent = "✨ 黃金地鼠出現！快點它！";
  } else {
    hole.classList.add("mole");
    message.textContent = "快打地鼠！";
  }
}

function startGame() {
  score = 0;
  time = 30;
  isPlaying = true;

  scoreText.textContent = score;
  timeText.textContent = time;
  message.textContent = "遊戲開始！";

  endModal.classList.add("hidden");
  clearHoles();

  clearInterval(gameTimer);
  clearInterval(moleTimer);

  showMole();

  moleTimer = setInterval(showMole, 750);

  gameTimer = setInterval(() => {
    time--;
    timeText.textContent = time;

    if (time <= 0) {
      endGame();
    }
  }, 1000);
}

function endGame() {
  isPlaying = false;

  clearInterval(gameTimer);
  clearInterval(moleTimer);
  clearHoles();

  if (score > highScore) {
    highScore = score;
    localStorage.setItem("whackMasterHighScore", highScore);
  }

  highScoreText.textContent = highScore;
  finalScore.textContent = score;
  finalHighScore.textContent = highScore;

  message.textContent = "遊戲結束！";
  endModal.classList.remove("hidden");
}

holes.forEach((hole) => {
  hole.addEventListener("click", () => {
    if (!isPlaying) return;

    if (hole.classList.contains("mole")) {
      score += 1;
      scoreText.textContent = score;
      playHitSound("normal");
      hole.classList.remove("mole");
      showMole();
    }

    if (hole.classList.contains("gold")) {
      score += 10;
      scoreText.textContent = score;
      playHitSound("gold");
      hole.classList.remove("gold");
      message.textContent = "💰 黃金地鼠 +10 分！";
      showMole();
    }
  });
});

startBtn.addEventListener("click", startGame);
restartBtn.addEventListener("click", startGame);