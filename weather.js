const apikey = "7250bee6e4d0586c799e512a79ee09b1";
const apiurl = "https://api.openweathermap.org/data/2.5/weather?units=metric&q=";

const searchBox = document.querySelector(".search input");
const searchBtn = document.querySelector(".search button");
const weatherIcon = document.querySelector(".weather-icon");

async function checkWeather(city) {
    try {
        const response = await fetch(`${apiurl}${city}&appid=${apikey}`);
        const data = await response.json();

        if (Number(data.cod) !== 200) {
            alert(data.message || "City not found");
            return;
        }

        document.querySelector(".city").innerHTML = data.name;
        document.querySelector(".temp").innerHTML = Math.round(data.main.temp) + "°C";
        document.querySelector(".humidity").innerHTML = data.main.humidity + "%";
        document.querySelector(".wind").innerHTML = data.wind.speed + "km/h";

        const condition = data.weather[0].main;

        if (condition == "Clouds") {
            weatherIcon.src = "images/clouds.png";
        }
        else if (condition == "Clear") {
            weatherIcon.src = "images/clear.png";
        }
        else if (condition == "Rain") {
            weatherIcon.src = "images/rain.png";
        }
        else if (condition == "Drizzle") {
            weatherIcon.src = "images/drizzle.png";
        }
        else if (condition == "Snow") {
            weatherIcon.src = "images/snow.png";
        }
        else if (condition == "Mist" || condition == "Haze" || condition == "Fog") {
            weatherIcon.src = "images/mist.png";
        }
        else if (condition == "Thunderstorm") {
            weatherIcon.src = "images/thunder.png";
        }

        document.querySelector(".weather").style.display = "block";
    }
    catch (error) {
        console.error("Error fetching weather data:", error);
        alert("Something went wrong. Please try again.");
    }
}

searchBtn.addEventListener("click", () => {
    const city = searchBox.value.trim();
    if (city !== "") {
        checkWeather(city);
    }
});

searchBox.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        const city = searchBox.value.trim();
        if (city !== "") {
            checkWeather(city);
        }
    }
});