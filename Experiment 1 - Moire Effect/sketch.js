let mode = 1;

function setup() {
  createCanvas(windowWidth, windowHeight);
}

function keyPressed() {
  if (key >= '1' && key <= '3') {
    mode = int(key);
  }
}

function draw() {
  background(0);

  if (mode === 1) rotatingCircles();
  if (mode === 2) mouseLines();
  if (mode === 3) wavePattern();
}

/* VARIATION 1 */
function rotatingCircles() {
  translate(width / 2, height / 2);

  stroke(255);
  noFill();

  for (let i = 0; i < 40; i++) {
    rotate(frameCount * 0.0005);
    ellipse(0, 0, i * 20 + sin(frameCount * 0.02) * 50);
  }
}

/* VARIATION 2 */
function mouseLines() {
  stroke(255);

  for (let i = 0; i < width; i += 10) {
    line(i, 0, mouseX, mouseY);
  }

  for (let j = 0; j < height; j += 10) {
    line(0, j, mouseX, mouseY);
  }
}

/* VARIATION 3 */
function wavePattern() {
  noFill();
  stroke(0, 255, 255);

  for (let y = 0; y < height; y += 20) {
    beginShape();

    for (let x = 0; x < width; x += 10) {
      let offset = sin(x * 0.02 + frameCount * 0.05 + y * 0.05) * 40;
      vertex(x, y + offset);
    }

    endShape();
  }
}