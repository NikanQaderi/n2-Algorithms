console.log("nikan")
   const totalcities = parseInt(prompt("please enter cities"))     
var cities = [];
// var totalcities = 5;
var recorddistance;
var bestever;
function setup() {
    createCanvas(600, 600)
    for (var i = 0; i < totalcities; i++) {
        var v = createVector(random(width), random(height));
        cities.push(v);
        var distance = calcdistance(cities);
        recorddistance = distance;
        bestever =cities.slice();
    }
}
function draw() {
    background(0);
    fill(255);
    for (var i = 0; i < cities.length; i++) {
        ellipse(cities[i].x, cities[i].y, 8, 8);
    }
    stroke(255);
    strokeWeight(2);
    noFill();
    beginShape();
    for(var i=0; i < cities.length ; i++){
        vertex(cities[i].x , cities[i].y);
    }
    endShape();
    var i = floor(random(cities.length));
    var j = floor(random(cities.length));
    swap( cities , i , j)
    var distance = calcdistance(cities);
    if ( distance < recorddistance){
        recorddistance = distance;
        bestever = cities.slice();
        console.log(recorddistance);
    }
     stroke(255 , 0 , 255);
    strokeWeight(4);
    noFill();
    beginShape();
    for(var i=0; i < cities.length ; i++){
        vertex(bestever[i].x , bestever[i].y);
    }
    endShape();
}
function swap( a , i , j){
    var temp = a[i];
    a[i] = a[j];
    a[j] = temp;
}
function calcdistance(points){
    var sum = 0;
    for (var i = 0; i <points.length -1 ; i++){
        var distance = dist(points[i].x , points[i].y , points[i + 1].x , points[i + 1].y)
        sum += distance ;
        return sum;
    }
}
