const API_KEY = "335f32560f30be27097d2000ec22381a";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Fetch weather data for a location
async function getWeather(location) {
  const url = `${BASE_URL}?q=${location}&appid=${API_KEY}&units=metric`;

  // Show loading, hide results
  document.getElementById("loading").style.display = "block";
  document.getElementById("weatherResult").style.display = "none";

  try {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error("Location not found");
    }

    const data = await response.json();
    const processed = processWeatherData(data);

    // Hide loading
    document.getElementById("loading").style.display = "none";

    displayWeather(processed);
  } catch (error) {
    console.error("Error fetching weather:", error.message);

    document.getElementById("loading").style.display = "none"; // hide loading
    document.getElementById("weatherResult").style.display = "block";
    document.getElementById("weatherResult").innerHTML =
      `<p style="color:red;">${error.message}</p>`;
  }
}

// Extract only the data we need
function processWeatherData(data) {
  return {
    city: data.name,
    temperature: data.main.temp,
    feelsLike: data.main.feels_like,
    humidity: data.main.humidity,
    condition: data.weather[0].description,
    icon: data.weather[0].icon
  };
}

// Display info on the page
function displayWeather(weather) {
  document.getElementById("cityName").textContent = weather.city;
  document.getElementById("temp").textContent = weather.temperature;
  document.getElementById("feelsLike").textContent = weather.feelsLike;
  document.getElementById("humidity").textContent = weather.humidity;
  document.getElementById("condition").textContent = weather.condition;
  document.getElementById("icon").src =
    `https://openweathermap.org/img/wn/${weather.icon}@2x.png`;

  document.getElementById("weatherResult").style.display = "block";
}

// Handle form submission
document.getElementById("weatherForm").addEventListener("submit", function(e) {
  e.preventDefault(); 
  const location = document.getElementById("locationInput").value.trim();
  if (location) {
    getWeather(location);
  }
});
