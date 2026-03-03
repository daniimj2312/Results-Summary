const scoreElement = document.getElementById("score");

let score = 0;
let finalScore = 76;

function animateScore() {
  if (score < finalScore) {
    score++;
    scoreElement.textContent = score;
    setTimeout(animateScore, 20);
  }
}

animateScore();