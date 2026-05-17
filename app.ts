const cityInput = document.getElementById("cityInput") as HTMLInputElement;
const searchBtn = document.getElementById("searchBtn") as HTMLButtonElement;
const city = document.getElementById("city") as HTMLHeadingElement;
const weatherIcon = document.getElementById("weatherIcon") as HTMLImageElement;
const temp = document.getElementById("temperature") as HTMLHeadingElement;
const desc = document.getElementById("description") as HTMLParagraphElement;
const humidity = document.getElementById("humidity") as HTMLParagraphElement;
const wind = document.getElementById("wind") as HTMLParagraphElement;
const errorText = document.getElementById("error") as HTMLParagraphElement;
const loading = document.getElementById("loading") as HTMLParagraphElement;

interface weatherData{
    name: string;
    main: {
        temp: number;
        humidity: number
    };
    weather: {
        description: string;
        icon: string
    }[];
    wind: {
        speed: number;
    }
}
searchBtn.addEventListener("click", () => {
    const cityName = cityInput.value.trim();
    if(cityName === ""){
        errorText.innerHTML = "Please enter a city name"
    }
    fetchWeather(cityName);
});

async function fetchWeather(cityName: string) : Promise<void>{
    try{
        loading.classList.add("loadings");
        loading.style.display = "block";
        city.textContent ="";
        temp.textContent = "";
        desc.textContent ="";
        humidity.textContent = "";
        wind.textContent = "";
        errorText.textContent = "";
        const apiKey = "API_Key";

        const response = await fetch(
            `https://api.openweathermap.org/data/2.5/weather?q=${cityName}&appid=${apiKey}&units=metric`
        );
        if(!response.ok){
            throw new Error("city not found");
        }

        const data: weatherData = await response.json();
        city.textContent = data.name;
        temp.textContent = `${Math.round(data.main.temp)}°C`;
        desc.textContent = data.weather[0].description;
        humidity.textContent = `${data.main.humidity}%`;
        wind.textContent = `${data.wind.speed}km/hr`;
        loading.style.display = "none";
        weatherIcon.style.display = "block";
        weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
    } catch(error){
        loading.style.display = "none";
        errorText.textContent = "city not found";
        console.log(error);
    }
}