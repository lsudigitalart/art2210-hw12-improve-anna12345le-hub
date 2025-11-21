function setup() {
  createCanvas(400, 400);
  noStroke();
}

function draw() {
  background(20);

  let index = 0;
  for (let y = 30; y <= 375; y += 5) {
    let w = (index % 20 < 10) ? 100 : 300;
    fill(200);
    ellipse(200, y, w, 4);
    index++;
  }

  let centers = [
    [100, 152.5],
    [100, 252.5],
    [300, 152.5],
    [300, 252.5]
  ];

  for (let i = 0; i < centers.length; i++) {
    let cx = centers[i][0];
    let cy = centers[i][1];

    fill(255);
    ellipse(cx, cy, 40, 40);

    let dMouse = dist(mouseX, mouseY, cx, cy);
    if (dMouse < 50) {
      fill(200, 80, 80);
    } else {
      fill(50, 100, 200);
    }
    ellipse(cx, cy, 20, 20);

    let dx = mouseX - cx;
    let dy = mouseY - cy;
    let d = sqrt(dx * dx + dy * dy);
    let maxOffset = 6;
    let px = cx;
    let py = cy;
    if (d > 0) {
      let ratio = min(maxOffset / d, 1);
      px = cx + dx * ratio;
      py = cy + dy * ratio;
    }

    if (mouseIsPressed) {
      fill(20);
      rect(cx - 20, cy - 10, 40, 20, 4);
    } else {
      fill(0);
      ellipse(px, py, 10, 10);
    }
  }
}
