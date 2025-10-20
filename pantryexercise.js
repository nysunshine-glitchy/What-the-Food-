let data;
let url = 'https://docs.google.com/spreadsheets/d/e/2PACX-1vTFFgsKV4xoX02RlGoRF99BR3PDqepaAMAogartmzy4lsyoQexjMrIKCfkdDUlNze7KR7GKtvtqWSBo/pub?gid=0&single=true&output=csv';

let x = 200;
let y = 200;
let baseSize = 50;
let size = baseSize;
let hoverGrow = 1.2; //growth when hovered over
let speed = 0.1; //growth rate


function preload(){
data = loadTable(url, 'csv', 'header');

}


function setup(){
createCanvas(400, 400);


}

function draw(){
background(218,218,150);



if (data){
let numRows = data.getRowCount();
let names = data.getColumn('Food');
let servingSize = data.getColumn('Serving Size');
let cal = data.getColumn('Calories');
let sug = data.getColumn('Sugar');
//let carbs = data.getColumn("Carbs");
let sodi = data.getColumn("Sodium");
let fib = data.getColumn('Fiber');

for (let i = 0; i < numRows; i++){
let x = 50;
let y = 100 + i * 50;
let w = sodi[i];
let h = 10;

rect(x, y, w, h);


textAlign(LEFT);
fill(255);
textSize(14);
text(names[i], x, y - 5);

textAlign(CENTER);
text("Sodium in mgs", width / 2, 50);

}
}
}