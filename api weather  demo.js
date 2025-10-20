let weather;

function setup() {
  createCanvas(400, 400);

  loadJSON(
    "https://api.open-meteo.com/v1/forecast?latitude=52.52&longitude=13.41&current=temperature_2m,is_day,relative_humidity_2m,precipitation,rain,showers,wind_speed_10m&timezone=America%2FLos_Angeles&wind_speed_unit=mph&temperature_unit=fahrenheit&precipitation_unit=inch", gotData
  );
}

function gotData(data) {
  weather = data;
}

function draw() {
  background(0);

 // console.log(weather);
  if (weather){
    fill(255,200, 0);
    textSize(30);
    textAlign(CENTER);
   // text(weather.latitude, width/2, height/2);
    text(weather.current.time, width/2, height/2 - 40);
    text(weather.current.temperature_2m + "F", width/2, height/2 +80);
text("wind speed" + weather.current.wind_speed_10m + "mph", width/2, height/2 + 120);
text("current humidity" + weather.current.relative_humidity_2m + "F", width/2, height/2 + 160);

    fill(weather.current.temperature_2m, 255, 0);
    ellipse(200, 200, weather.current.temperature_2m)
  }
}
