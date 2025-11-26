let hairY = 80;       // 머리 기본 높이
let targetY = 80;     // 목표 높이
let hairColor = 0;    // 0: 검정, 1: 노랑

function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background(230);

  
  // 목
  rect(185, 210, 40, 80, 20);

  // 몸통

  triangle(120, 320, 280, 320, 200, 250);

  // 얼굴
  fill(255, 220, 180);
  ellipse(200, 150, 120, 140);

  // 머리카락 (for문으로 여러 가닥)
  fill(hairColor === 0 ? 0 : color(255, 220, 50));
  beginShape();
  for (let x = 140; x <= 260; x += 15) {
    vertex(x, hairY);
  }
  for (let d = 260; d <= 300; d += 15) {
    vertex(d, hairY+d-260);
  }
  for (let f = 140; f <= 100; f -= 15) {
    vertex(f, hairY+f-140);
  }
  endShape(CLOSE);

  // 눈
  fill(0);
  ellipse(180, 150, 15);
  ellipse(220, 150, 15);

}

// 마우스 클릭 → 머리색 변경
function mousePressed() {
  hairColor = (hairColor + 1) % 2;
  saveGif('p5js', 10);
}

// 키 누름 → 머리카락 솟음
function keyPressed() {
  targetY = 60;
   background(255, 210, 0)
}

// 키 뗌 → 원래 위치로
function keyReleased() {
  targetY = 80;
 }