let ballX;
let speed = 0;
let winner = "";

function setup() {
  createCanvas(windowWidth, windowHeight);

  ballX = width / 2;

  textAlign(CENTER, CENTER);
  textSize(40);
}

function draw() {
  background(20);

  /* CENTER LINE */
  stroke(255);
  line(width / 2, 0, width / 2, height);

  /* BALL */
  noStroke();
  fill(0, 255, 255);
  circle(ballX, height / 2, 80);

  /* MOVEMENT */
  ballX += speed;
  speed *= 0.95;

  /* UI TEXT */
  fill(255);
  textSize(24);

  text("PLAYER 1 → Press A", width * 0.25, 80);
  text("PLAYER 2 → Press L", width * 0.75, 80);

  /* WIN CONDITIONS */
  if (ballX < 50) {
    winner = "PLAYER 2 WINS!";
    endGame();
  }

  if (ballX > width - 50) {
    winner = "PLAYER 1 WINS!";
    endGame();
  }
}

/* KEY CONTROLS */
function keyPressed() {

  /* PLAYER 1 */
  if (key === 'a' || key === 'A') {
    speed += 3;
  }

  /* PLAYER 2 */
  if (key === 'l' || key === 'L') {
    speed -= 3;
  }
}

/* END SCREEN */
function endGame() {
  background(0);

  fill(255, 255, 0);
  textSize(60);

  text(winner, width / 2, height / 2);

  noLoop();
}