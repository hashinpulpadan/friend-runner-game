const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

// ---------- SOUND ----------
const jumpSound = new Audio(
  "https://www.soundjay.com/human/sounds/human-voice-aha-01.mp3"
);

// ---------- GAME VARIABLES ----------
let gravity = 0.6;
let gameSpeed = 6;
let score = 0;
let jumpCount = 0;
let jumpText = "";

// ---------- PLAYER ----------
const player = {
  x: 50,
  y: 170,
  width: 90,
  height: 110,
  velocityY: 0,
  jumping: false,
  image: new Image()
};
player.image.src = "runner.png";

// ---------- GROUND ----------
const groundY = 260;

// ---------- OBSTACLES ----------
let obstacles = [];

// ---------- CONTROLS ----------
document.addEventListener("keydown", (e) => {
  if (e.code === "Space" && !player.jumping) {
    player.velocityY = -13;
    player.jumping = true;

    // PLAY SOUND
    jumpSound.currentTime = 0;
    jumpSound.play();

    // CHANGE TEXT EVERY JUMP
    jumpCount++;
    if (jumpCount % 2 === 1) {
      jumpText = "Ahana";               // 👈 FIXED
    } else {
      jumpText = "I am coming to you";
    }
  }
});

// ---------- GAME LOOP ----------
function gameLoop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  // DRAW GROUND
  ctx.fillStyle = "#444";
  ctx.fillRect(0, groundY, canvas.width, 2);

  // PLAYER PHYSICS
  player.velocityY += gravity;
  player.y += player.velocityY;

  if (player.y >= 170) {
    player.y = 170;
    player.velocityY = 0;
    player.jumping = false;
  }

  // DRAW PLAYER
  ctx.drawImage(player.image, player.x, player.y, player.width, player.height);

  // SPAWN OBSTACLES
  if (Math.random() < 0.02) {
    obstacles.push({
      x: canvas.width,
      y: 230,
      width: 20,
      height: 30
    });
  }

  // DRAW OBSTACLES
  ctx.fillStyle = "black";
  for (let i = 0; i < obstacles.length; i++) {
    obstacles[i].x -= gameSpeed;
    ctx.fillRect(
      obstacles[i].x,
      obstacles[i].y,
      obstacles[i].width,
      obstacles[i].height
    );

    // COLLISION
    if (
      player.x < obstacles[i].x + obstacles[i].width &&
      player.x + player.width > obstacles[i].x &&
      player.y < obstacles[i].y + obstacles[i].height &&
      player.y + player.height > obstacles[i].y
    ) {
      alert("Game Over! Score: " + score);
      location.reload();
    }
  }

  // SCORE
  score++;
  ctx.fillStyle = "black";
  ctx.font = "16px Arial";
  ctx.fillText("Score: " + score, 10, 20);

  // JUMP TEXT
  ctx.font = "24px Arial";
  ctx.fillStyle = "darkred";
  ctx.fillText(jumpText, 250, 50);

  requestAnimationFrame(gameLoop);
}

gameLoop();