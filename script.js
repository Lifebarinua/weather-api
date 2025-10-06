// Replace with your actual OpenWeatherMap API key
const API_KEY = "335f32560f30be27097d2000ec22381a";
const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

// Function to fetch weather data for a location
function getWeather(location) {
  const url = `${BASE_URL}?q=${location}&appid=${API_KEY}&units=metric`;

  fetch(url)
    .then(response => {
      if (!response.ok) {
        throw new Error("Network response was not ok");
      }
      return response.json();
    })
    .then(data => {
      // For now, just log some weather info
      console.log(`Weather in ${data.name}:`);
      console.log(`Temperature: ${data.main.temp}°C`);
      console.log(`Condition: ${data.weather[0].description}`);
    })
    .catch(error => {
      console.error("Error fetching weather:", error);
    });
}

// Example usage
getWeather("London");
getWeather("New York");
getWeather("Lagos");