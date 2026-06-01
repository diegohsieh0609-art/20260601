let stars = [];
let bullets = [];
const starCount = 12;

function setup() {
  createCanvas(windowWidth, windowHeight);
  noStroke();
  for (let i = 0; i < starCount; i++) {
    stars.push(createStar(i));
  }
}

function windowResized() {
  resizeCanvas(windowWidth, windowHeight);
}

function draw() {
  background(20);

  drawArrow();
  updateBullets();
  updateStars();
  checkCollisions();

  fill(255);
  textSize(14);
  textAlign(LEFT, TOP);
  text('點擊滑鼠發射小球，朝向滑鼠方向射出。', 20, 20);
}

function mousePressed() {
  let center = createVector(width / 2, height / 2);
  let target = createVector(mouseX, mouseY);
  let direction = p5.Vector.sub(target, center).normalize();
  bullets.push(new Bullet(center.x + direction.x * 30, center.y + direction.y * 30, direction));
}

function drawArrow() {
  push();
  translate(width / 2, height / 2);
  let angle = atan2(mouseY - height / 2, mouseX - width / 2);
  rotate(angle);
  fill(240, 240, 100);
  beginShape();
  vertex(40, 0);
  vertex(-15, -12);
  vertex(-5, 0);
  vertex(-15, 12);
  endShape(CLOSE);
  fill(180, 220, 255);
  rect(-5, -8, 25, 16, 5);
  pop();
}

function updateBullets() {
  for (let i = bullets.length - 1; i >= 0; i--) {
    bullets[i].update();
    bullets[i].display();
    if (bullets[i].isOffscreen()) {
      bullets.splice(i, 1);
    }
  }
}

function updateStars() {
  for (let star of stars) {
    star.update();
    star.display();
  }
}

function checkCollisions() {
  for (let b = bullets.length - 1; b >= 0; b--) {
    let bullet = bullets[b];
    for (let s = stars.length - 1; s >= 0; s--) {
      let star = stars[s];
      let distance = dist(bullet.pos.x, bullet.pos.y, star.pos.x, star.pos.y);
      if (distance < star.size * 0.35 + bullet.radius) {
        bullets.splice(b, 1);
        stars.splice(s, 1);
        stars.push(createStar(stars.length));
        break;
      }
    }
  }
}

function createStar(index) {
  let x = random(80, width - 80);
  let y = random(80, height - 80);
  let size = random(40, 80);
  let speed = random(0.01, 0.05);
  let fillColor = colorFromPalette(index);
  let vx = random(-1.2, 1.2);
  let vy = random(-1.2, 1.2);
  return new Star(x, y, size, fillColor, speed, vx, vy);
}

function colorFromPalette(index) {
  let palette = [
    '#FFB74D',
    '#F06292',
    '#4DB6AC',
    '#BA68C8',
    '#FFD54F',
    '#4FC3F7',
    '#81C784',
    '#E57373'
  ];
  return palette[index % palette.length];
}

class Bullet {
  constructor(x, y, direction) {
    this.pos = createVector(x, y);
    this.vel = direction.copy().mult(8);
    this.radius = 8;
  }

  update() {
    this.pos.add(this.vel);
  }

  display() {
    fill(255, 220, 100);
    circle(this.pos.x, this.pos.y, this.radius * 2);
    fill(255, 150);
    circle(this.pos.x + this.vel.x * 2, this.pos.y + this.vel.y * 2, this.radius * 1.2);
  }

  isOffscreen() {
    return this.pos.x < -20 || this.pos.x > width + 20 || this.pos.y < -20 || this.pos.y > height + 20;
  }
}

class Star {
  constructor(x, y, size, fillColor, speed, vx, vy) {
    this.pos = createVector(x, y);
    this.size = size;
    this.fillColor = fillColor;
    this.angle = random(TWO_PI);
    this.angularSpeed = speed * (random() < 0.5 ? 1 : -1);
    this.vel = createVector(vx, vy);
  }

  update() {
    this.angle += this.angularSpeed;
    this.pos.add(this.vel);
    if (this.pos.x < this.size || this.pos.x > width - this.size) {
      this.vel.x *= -1;
    }
    if (this.pos.y < this.size || this.pos.y > height - this.size) {
      this.vel.y *= -1;
    }
  }

  display() {
    push();
    translate(this.pos.x, this.pos.y);
    rotate(this.angle);
    fill(this.fillColor);
    beginShape();
    let points = 5;
    let outerR = this.size * 0.5;
    let innerR = outerR * 0.45;
    for (let i = 0; i < points * 2; i++) {
      let radius = i % 2 === 0 ? outerR : innerR;
      let a = i * PI / points;
      let sx = cos(a) * radius;
      let sy = sin(a) * radius;
      vertex(sx, sy);
    }
    endShape(CLOSE);
    fill(255);
    ellipse(0, 0, this.size * 0.18);
    fill(0);
    ellipse(0, 0, this.size * 0.08);
    pop();
  }
}
