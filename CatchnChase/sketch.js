
let ballX = 300;
let ballY = 300;
let ballSize = 50;
let triangleX = 300;
let triangleY = 300;
let score = 0;
let gameState = "START";
let img;

async function setup() {
  createCanvas(600, 600);
  textAlign(CENTER);
  textSize(20);

  imageMode(CENTER);
 img = await loadImage("Ed.png");
  
}

function draw() {
  background(220);

  background('rgba(0, 255, 0, 0.25)');

  describe('A canvas with a transparent green background.');

 if (gameState == "START"){
   startScreen();
 }

  
  if  (gameState == "L1") {
  levelOne();
  fill ('tomato');
  }

  if (gameState =="L2") {
    levelTwo();
    fill ('cornflowerblue')
  }

  if (gameState == "L3") {
    levelThree();
    fill ('Midnight Blue')
  }
  if (gameState == "WIN") {
    endScreen();
  }
  
  // end draw
  
text("Score: " + score, width / 2, 40)
}
function startScreen(){
 background(30);
 fill(255);

  text("CATCH AND CHASE", width / 2, height / 2 -30);
  text("press any key to start", width/ 2, height / 2 + 10)

  if (keyIsPressed){
    gameState = "L1";
  }
}

function levelOne() {

  text("level One", width / 2, height - 20);

  let distToBall = dist(ballX, ballY, mouseX, mouseY);
  let distTotriangle = dist(triangleX, triangleY, mouseX, mouseY);
  if (distToBall < ballSize / 2 || distTotriangle < ballSize / 2){
    ballX = random (width);
    ballY = random (height);
    triangleX = random (width);
    triangleY = random (height);
    score = score + 1;
  image(img, ballX, ballY, ballSize, ballSize);
  }
  
 if (score >= 5) {
  gameState = "L2";
 }
  
   line(ballX, ballY, mouseX, mouseY);

  circle(ballX, ballY,ballSize);
}


function levelTwo() {

  text("level Two", width / 2, height - 20);
   circle(ballX, ballY,ballSize);
  image(img, ballX, ballY, ballSize, ballSize);
  triangle(ballX, ballY, mouseX, mouseY, ballX - 20, ballY - 20);
  var distToBall = dist(ballX, ballY, mouseX, mouseY);
  if (distToBall < ballSize / 2) {
    ballX = random (width);
    ballY = random (height);
    score = score + 1;

  }
   if (score >= 10) {
    gameState = "L3";
  }
}
// end level two 

function levelThree(){

  text ("level Three", width /2, height - 20);
  circle(ballX, ballY,ballSize);
  image(img, ballX, ballY, ballSize, ballSize);
  triangle(ballX, ballY, mouseX, mouseY, ballX - 20, ballY - 20);
  var distToBall = dist(ballX, ballY, mouseX, mouseY);
  if (distToBall < ballSize / 2) {
    ballX = random (width);
    ballY = random (height);
    score = score + 1;
}
  if (score >= 20){
    gameState = "WIN";
  }
 // end screen begin
}
  
 function endScreen(){
    background(20, 25, 40);

  fill(100,255, 220);
   textSize(40);
   text("ITS OVER", width/2, 240);

   fill(255);
   textSize(22);
   text("Mission Accomplished.", width/2, 300);
 }

