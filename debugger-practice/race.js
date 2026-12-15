function drawRacer(x, y){
  rect(x+8,y+12,10);
  circle(x+8,y+12,10);
}

function setup(){
  createCanvas(300,200)
  drawRacer(40,50)
  drawRacer(100,100)
}
function keyPressed(){
  
}