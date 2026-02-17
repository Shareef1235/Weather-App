// Get DOM elements
const cityInput = document.getElementById('city-input');
const searchBtn = document.getElementById('search-btn');
const cityNameEl = document.getElementById('city-name');
const temperatureEl = document.getElementById('temperature');
const descriptionEl = document.getElementById('description');
const humidityEl = document.getElementById('humidity');
const windSpeedEl = document.getElementById('wind-speed');
const weatherResults = document.getElementById('weather-results');

// Array of possible weather descriptions
const descriptions = ['Sunny', 'Cloudy', 'Rainy', 'Snowy', 'Windy', 'Foggy', 'Stormy'];

// Function to generate random weather data
function generateWeather() {
    const city = cityInput.value.trim() || 'Unknown City'; // Use input or default
    const temperature = Math.floor(Math.random() * 51) - 10; // -10 to 40°C
    const description = descriptions[Math.floor(Math.random() * descriptions.length)];
    const humidity = Math.floor(Math.random() * 101); // 0-100%
    const windSpeed = Math.floor(Math.random() * 51); // 0-50 km/h

    // Update the display
    cityNameEl.textContent = `City: ${city}`;
    temperatureEl.textContent = `Temperature: ${temperature}°C`;
    descriptionEl.textContent = `Description: ${description}`;
    humidityEl.textContent = `Humidity: ${humidity}%`;
    windSpeedEl.textContent = `Wind Speed: ${windSpeed} km/h`;

    // Show results with animation (CSS handles fade-in)
    weatherResults.style.display = 'flex';
}

// Event listener for search button
searchBtn.addEventListener('click', generateWeather);

// Allow Enter key to trigger search
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateWeather();
    }
});