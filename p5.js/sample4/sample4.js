function setup() {
  createCanvas(600, 768);
 
}

function draw() {
  // ===== 배경 =====
  background(187, 222, 247); // 하늘색
  // 잔디
  noStroke();
  fill(91, 191, 101);
  let groundY = height * 0.78;
  rect(0, groundY, width, height - groundY);

  // ===== 나무 몸통 =====
  let trunkW = 80;
  let trunkH = 200;
  let trunkX = width / 2 - trunkW / 2;
  let trunkY = groundY - trunkH;

  fill(129, 85, 31);
  rect(trunkX, trunkY, trunkW, trunkH);

  // ===== 나무 머리(동그라미들) =====
  let cx = width / 2;
  let cy = trunkY - 40; // 몸통 위쪽보다 조금 위에

  stroke(0);
  strokeWeight(1);

  // 큰 기본 초록 원(바탕)
  fill(64, 170, 73);
  ellipse(cx, cy, 360, 360);

  // 바깥쪽 6개의 큰 원 (초록/파랑 번갈아)
  let outerR = 150;    
  let t = frameCount*0.01  // 중심으로부터의 거리
  let circleSize = 190+60 * sin(t);  // 원 지름

 
        for (let i = 0; i < 6; i++) {
    let angleDeg = -90 + i * 60; // 위에서부터 시계 방향
    let angle = radians(angleDeg);
    let x = cx + cos(angle) * outerR;
    let y = cy + sin(angle) * outerR;

    // 색 번갈기: 짝수 인덱스 초록, 홀수 인덱스 파랑
    if (i % 2 === 0) {
      fill(64, 170, 73); // 초록
    } else {
      fill(35, 161, 204); // 파랑
    }
    ellipse(x, y, circleSize, circleSize);
}


  // 중심 보라색 원
  let fr = 60*sin(t)

  fill(61, 21, 90);
  ellipse(cx, cy, 210+fr, 210+fr);

  // ===== 안쪽 작은 점들 =====
  // 점 색상
  fill(72, 92, 203);
  stroke(36, 59, 142);

  // 왼쪽 세로 줄
  let dotR = 12;
  let leftX = cx - 80;
  let rightX = cx + 80;
  let startY = cy - 30;
  let gap = 25;

  for (let i = 0; i < 5; i++) {
    let y = startY + i * gap;
    ellipse(leftX, y+random(50), dotR, dotR);
    ellipse(rightX, y+random(50), dotR, dotR);
  }

  // 아래쪽 반원 모양 점들
  let bottomDots = 6;
  let bdRadius = 70; // 중심에서의 거리

  for (let i = 0; i < bottomDots; i++) {
    // -160도 ~ -20도 사이로 반원 배치
    let angleDeg = map(i, 0, bottomDots - 1, 200, 340);
    let angle = radians(angleDeg);
    let x = cx + cos(angle) * bdRadius;
    let y = cy + sin(angle) * bdRadius;
    ellipse(x, y, dotR, dotR);
  }
  console.log(frameRate()); 
  fill(210,40,50);
  ellipse(20, 20, 100+fr,100+fr);//태양
  mousePressed();
}
function mousePressed(){
    fill(random(255), random(255), random(255));
    ellipse(mouseX, mouseY, 100,100);
}
function keyPressed(){
    if(key=='s'){
        saveGif('myabstract',10)
    }
}