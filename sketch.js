
// dimension = file width / height in pixels
let dimension = 800;

let canvasMargin, x,y;

function setup() {
  // initialize canvas
  createCanvas(dimension, dimension);
  
  
  // create slider interfaces
  sliderMargin = createSlider(50,dimension/3,50,10);
  sliderShapeCount = createSlider(1,100,50,1);
  sliderShapeDiameter = createSlider(0,1,1,0.1);
  sliderOscillatorSpeed = createSlider(0,3,1,0.1);
  sliderOscillatorOffset = createSlider(-20,20,1,0.1);
  
  
  mySelect = createSelect();

  mySelect.option('fill');
  mySelect.option('no fill');
  mySelect.selected('no fill');
  

  // ensure shapes placed with their centers on the coordinates
  rectMode(CENTER);
  // expect degrees instead of radians for sin, cos, etc.
  angleMode(DEGREES);
  
  textAlign(CENTER);
  textFont('Courier New');
  textSize(20);
  
}

function draw() {
  background(42);
  
  let shapeCount = sliderShapeCount.value();
  
  canvasMargin = sliderMargin.value();
      
  // diameter of the circle for positioning
  diameter = (width - 2*canvasMargin) / shapeCount;
  
  // diameter of the circle for sizing
  adjustedDiameter = sliderShapeDiameter.value()*diameter;
  
  //fill(255);
  

  let fillType = mySelect.value();
  
  if (fillType == 'fill')
 { fill(250); noStroke(); } 
  if (fillType == 'no fill')
 { noFill(); stroke(255); } 

  
  let OscillatorSpeed = sliderOscillatorSpeed.value();
  let OscillatorOffset = sliderOscillatorOffset.value();

  
  for (let j=0; j<shapeCount; j=j+1)
    {
  for (let i=0; i<shapeCount; i=i+1) 
  {
      x = diameter/2+i*diameter + canvasMargin;
      y = diameter/2+j*diameter + canvasMargin;
      // frames are counted 1, ..., n
    factor = sin(frameCount*OscillatorSpeed+OscillatorOffset*dist(width/2,height/2,x,y));  
    

    
    
      circle( x, y, adjustedDiameter * factor );

  }
    }
  
    text('// pulsating circle grid // ', width/2, canvasMargin/2);

 textSize(12);
  text('margin ' + canvasMargin + '    shape count '+ shapeCount*shapeCount +'    diameter '+sliderShapeDiameter.value()+'   oscillator speed '+OscillatorSpeed+'   oscillator offset '+ OscillatorOffset + '    ' +fillType, width/2, height-canvasMargin/2);
  

}