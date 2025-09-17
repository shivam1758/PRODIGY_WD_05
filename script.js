const apiKey = "YOUR_API_KEY_HERE"; // <-- Replace with your OpenWeatherMap API key

const searchBtn = document.getElementById("searchBtn");
const locBtn = document.getElementById("locBtn");
const input = document.getElementById("locationInput");

const weatherCard = document.getElementById("weatherCard");
const cityName = document.getElementById("cityName");
const description = document.getElementById("description");
const temp = document.getElementById("temp");
const humidity = document.getElementById("humidity");
const wind = document.getElementById("wind");
const icon = document.getElementById("icon");

// Fetch weather by city name
async function getWeatherByCity(city) {
    const api_key = "7bd29979343e67e145b514cf4dd68aab";
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${api_key}`;
  try {
    const res = await fetch(
      url
    );
    if (!res.ok) throw new Error("City not found");
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    alert(err.message);
  }
}

// Fetch weather by coordinates
async function getWeatherByCoords(lat, lon) {
  try {
    const res = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${apiKey}&units=metric`
    );
    const data = await res.json();
    displayWeather(data);
  } catch (err) {
    alert("Unable to fetch location weather");
  }
}

// Display weather data
function displayWeather(data) {
  cityName.textContent = data.name;
  description.textContent = data.weather[0].description;
  temp.textContent = Math.round(data.main.temp);
  humidity.textContent = data.main.humidity;
  wind.textContent = data.wind.speed;
  icon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
  weatherCard.classList.remove("hidden");
}

// Event listeners
searchBtn.addEventListener("click", () => {
  const city = input.value.trim();
  if (city) getWeatherByCity(city);
});

locBtn.addEventListener("click", () => {
  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      pos => {
        getWeatherByCoords(pos.coords.latitude, pos.coords.longitude);
      },
      () => alert("Location access denied")
    );
  } else {
    alert("Geolocation not supported by your browser");
  }
});
