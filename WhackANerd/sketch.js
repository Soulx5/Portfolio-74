var ballx = 300;
var bally = 300;
var ballSize = 150;
var gameState = "START";
var NerdsWhacked = 0;
var bg;
var np;
var nr;
var fr;
var jb;
let img;
let myFont;


async function setup() {
  createCanvas(600, 600);
  // Load a custom font before the sketch starts
  myFont = await loadFont('DotGothic16-Regular.ttf');
  // Apply the loaded font
  textFont(myFont);
  textAlign(CENTER);
  textSize (20);

img = await loadImage("AVStart.png");
  imageMode(CENTER);

bg = await loadImage("backgroundavgn.jpg");
  imageMode(CENTER);

jb = await loadImage("dr jekyll bat.png");
  imageMode(CENTER); 

np = await loadImage("AVGN design iconn.png")
  imageMode(CENTER);

nr = await loadImage("AVGNBlu.png")
   imageMode(CENTER);

fr = await loadImage("AVGNRed.png")
  imageMode(CENTER);
}

function draw() {
  background(20, 25, 40);

  stroke(227, 38, 54);
  strokeWeight(5);
  fill(255);

  if (gameState == "START") {
    startScreen();
  }

  if (gameState == "L1") {
    levelOne();
  }

  if (gameState == "L2") {
    levelTwo();
  }

  if (gameState == "L3") {
    levelThree();
  }

  if (gameState == "WIN") {
    winScreen();
  }

  text(("Nerds Whacked: " + NerdsWhacked), width/2, 40);

} // end draw


function levelOne() {
  image(bg, width/2, height/2, 600, 600);
  text("LEVEL 1: Nerd Panicking", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    NerdsWhacked = NerdsWhacked + 1;
  }

  if (NerdsWhacked >= 10) {
    gameState = "L2";
  }

  // jekyll and hyde bat
  stroke(227, 38, 54);
  strokeWeight(5);
  line(ballx, bally, mouseX, mouseY);
  image(jb, mouseX, mouseY);
  

  image(np, ballx, bally, ballSize, ballSize);

} // end level one


function levelTwo() {
  image(bg, width/2, height/2, 600, 600);
  text("LEVEL 2: Nerd Resists !?", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    NerdsWhacked = NerdsWhacked + 1;
  }

  if (NerdsWhacked >= 20) {
    gameState = "L3";
  }

  image(nr, ballx, bally, ballSize, ballSize);

} // end level two


function levelThree() {
image(bg, width/2, height/2, 600, 600);

  fill(255);
  text("LEVEL 3: Filled with Rage", width/2, height-20);

  var distToBall = dist(ballx, bally, mouseX, mouseY);

  if (distToBall < ballSize/2) {
    ballx = random(width);
    bally = random(height);
    NerdsWhacked = NerdsWhacked + 1;
    ballSize = ballSize - 2;
  }

  if (NerdsWhacked >= 30) {
    gameState = "WIN";
  }

  line(ballx, bally, mouseX, mouseY);
  image(jb, mouseX, mouseY);
  image(fr, ballx, bally, ballSize, ballSize);

} // end level three


function startScreen() {
  background(128, 0, 32);

  fill(255);
  textSize(52);
  text("Whack-A-Nerd", width/2, 120);

  image(img, width/2, height/2, 250, 250);

  textSize(18);
  text("Whack the nerd with a bat of one his most feared games.", width/2, 470);

  textSize(20);
  text("Press any key to start", width/2, 510);

  if (keyIsPressed) {
    gameState = "L1";
  }

} // end start screen


function winScreen() {
  background(0, 122, 165);

  fill(255, 246, 0);
  textSize(60);
  text("WELL DONE !!!!!", width/2, 240);

  fill(255);
  textSize(30);
  text("Nerd successfully whacked......", width/2, 300);

} // end win screen