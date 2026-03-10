async function getWeather(){

let city = document.getElementById("city").value;

let apiKey = "789f74fba6eda07e5ab00ebce9d356a5";

let url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

let response = await fetch(url);

let data = await response.json();

let weatherBox = document.getElementById("result");

if(data.cod == 200){

weatherBox.innerHTML = `
<h2>${data.name}</h2>
<p>🌡 Temperature: ${data.main.temp} °C</p>
<p>💧 Humidity: ${data.main.humidity}%</p>
<p>🌬 Wind Speed: ${data.wind.speed}</p>
<p>🌦 Weather: ${data.weather[0].description}</p>
`;

let weatherMain = data.weather[0].main;

let body = document.getElementById("body");

if(weatherMain == "Clear"){
body.style.background="linear-gradient(to top,#fceabb,#f8b500)";
}

else if(weatherMain == "Clouds"){
body.style.background="linear-gradient(to top,#bdc3c7,#2c3e50)";
}

else if(weatherMain == "Rain"){
body.style.background="linear-gradient(to top,#4e54c8,#8f94fb)";
}

else{
body.style.background="linear-gradient(to top,#87ceeb,#e0f7ff)";
}

}
else{

weatherBox.innerHTML="City not found";

}

}