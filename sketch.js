let angulo = 0;

let stars = [];

let estrellasFugaces = [];

function setup() {

    let canvas = createCanvas(2000,500);

    canvas.parent("canvas-container");


    for(let i = 0; i < 200; i++){

    stars.push({

    x: random(width),

    y: random(height),

    size: random(0.8, 3.5),

    });
    }


for(let i = 0; i < 5; i++){

estrellasFugaces.push({

x: random(width),

y: random(height),

speed: random(8,15)

});

}

}

function draw(){


background(0);


noStroke();

fill(0,150,150,10);



fill(180,0,150);

for(let star of stars){

ellipse(star.x, star.y, star.size);

}

stroke(0,255,255);

for(let s of estrellasFugaces){

line(s.x, s.y, s.x - 30, s.y + 10);

s.x += s.speed;

s.y += s.speed * 0.3;

if(s.x > width || s.y > height){

s.x = random(width);

s.y = 0;

}

}


let centerX = width / 2 + cos(frameCount * 0.01) * 150;

let centerY = height / 2 + sin(frameCount * 0.01) * 150;


drawingContext.shadowBlur = 60;

drawingContext.shadowColor = "#a000ff";

noStroke();


fill(160,0,255,180);

ellipse(centerX, centerY, 50);


drawingContext.shadowBlur = 20;

drawingContext.shadowColor = "#ffffff";

fill(220,180,255,230);

ellipse(centerX, centerY, 18);

drawingContext.shadowBlur = 0;


fill(

random(10,25),

random(0,15),

random(20,25),

150

);

for(let i = 0; i < 30; i++){

let x = random(width);

let y = random(height);

ellipse(

x,

y,

random(3,12)

);


stroke(255,50);

line(centerX, centerY, x, y);

}


noFill();

stroke(0,255,255);

strokeWeight(3);

drawingContext.shadowBlur = 25;

drawingContext.shadowColor = "#00ffff";

ellipse(mouseX, mouseY, 40);

}
