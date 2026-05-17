"use strict";
const cityInput = document.getElementById("cityInput");
const searchBtn = document.getElementById("searchBtn");
const city = document.getElementById("city");
const weatherIcon = document.getElementById("weatherIcon");
const temp = document.getElementById("temperature");
const desc = document.getElementById("description");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const errorText = document.getElementById("error");
const loading = document.getElementById("loading");
searchBtn.addEventListener("click", () => {
    const cityName = cityInput.value.trim();
    if (cityName === "") {
        errorText.innerHTML = "Please enter a city name";
    }
    fetchWeather(cityName);
});
async function fetchWeather(cityName) {
    try {
        loading.classList.add("loadings");
        loading.style.display = "block";
        city.textContent = "";
        temp.textContent = "";
        desc.textContent = "";
        humidity.textContent = "";
        wind.textContent = "";
        errorText.textContent = "";
        const apiKey = "API_Key";
        const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`);
        if (!response.ok) {
            throw new Error("city not found");
        }
        const data = await response.json();
        city.textContent = data.name;
        temp.textContent = `${Math.round(data.main.temp)}°C`;
        desc.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${data.wind.speed}km/hr`;
        loading.style.display = "none";
        weatherIcon.style.display = "block";
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    }
    catch (error) {
        loading.style.display = "none";
        errorText.textContent = "city not found";
        console.log(error);
    }
}
