let brush = 1;
let strokes = [];

function setup() {
  createCanvas(windowWidth, windowHeight);
  background(10);
}

function keyPressed() {
  if (key >= '1' && key <= '4') brush = int(key);

  if (key === 'z') strokes.pop();
  if (key === 'c') strokes = [];
}

function mouseDragged() {
  strokes.push({
    x: mouseX,
    y: mouseY,
    px: pmouseX,
    py: pmouseY,
    type: brush
  });
}

function draw() {
  background(10, 20);

  for (let s of strokes) {
    if (s.type === 1) neon(s);
    if (s.type === 2) spray(s);
    if (s.type === 3) sketch(s);
    if (s.type === 4) mirror(s);
  }
}

/* 1 */
function neon(s) {
  stroke(0, 255, 255);
  strokeWeight(4);
  line(s.x, s.y, s.px, s.py);
}

/* 2 */
function spray(s) {
  noStroke();
  fill(255, 120, 255, 120);
  for (let i = 0; i < 6; i++) {
    circle(s.x + random(-10, 10), s.y + random(-10, 10), 6);
  }
}

/* 3 */
function sketch(s) {
  stroke(255, 100, 200, 150);
  strokeWeight(1);
  line(s.x, s.y, s.x + random(-20, 20), s.y + random(-20, 20));
}

/* 4 */
function mirror(s) {
  stroke(0, 255, 120);
  strokeWeight(3);
  line(s.x, s.y, width - s.x, s.y);
  line(s.x, s.y, s.x, height - s.y);
}