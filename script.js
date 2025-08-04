const inputBox = document.querySelector('.input-box');
const searchBtn = document.querySelector('#searchBtn');
const weather_img = document.querySelector('.weather-image');
const temprature = document.querySelector('.temprature');
const description = document.querySelector('.description');
const humidity = document.querySelector('#humidity');
const wind_speed = document.querySelector('#wind-speed');

async function checkWeather(city) {
    const api_key = "3d7f04db64b776118568b158010e157d";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
    const weather_data = await fetch(`${url}`)
        .then(response =>
            response.json()
        );
   console.log("fetch", weather_data);

   if(weather_data.cod==='404'){
    weather_img.src = "images/404.png"
    temprature.innerHTML = "";
    description.innerHTML="city not found";
    // humidity.innerHTML = "";
    // wind_speed.innerHTML = "";

   }

   temprature.innerHTML = `${Math.round(weather_data.main.temp-273.15)}°C`;
   description.innerHTML = `${weather_data.weather[0].description}`;
   humidity.innerHTML = `${weather_data.main.humidity}%`;
   wind_speed.innerHTML = `${weather_data.wind.speed}Km/H`;

   switch(weather_data.weather[0].main){
    case 'Rain':
        weather_img.src = "images/rain.png";
        break;
    case 'Clouds':
        weather_img.src = "images/cloud.png";
        break;
    case 'Clear':
        weather_img.src = "images/clear.png";
        break;
    case 'Mist':
        weather_img.src = "images/mist.png";
        break;
    case 'Snow':
        weather_img.src = "images/snow.png";
        break;
   }
}


searchBtn.addEventListener('click', () => {
    checkWeather(inputBox.value);
})