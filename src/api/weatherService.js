const API_KEY = 'df9b592e18a13ff167aeb071dd816d49'; // <--- PUT YOUR KEY HERE
const BASE_URL = 'https://api.openweathermap.org/data/2.5/weather';

export const fetchWeatherByCity = async (city) => {
  try {
    const response = await fetch(
      `${BASE_URL}?q=${city}&units=metric&appid=${API_KEY}`
    );
    if (!response.ok) throw new Error('City not found');
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const fetchWeatherByCoords = async (lat, lon) => {
  try {
    const response = await fetch(
      `${BASE_URL}?lat=${lat}&lon=${lon}&units=metric&appid=${API_KEY}`
    );
    if (!response.ok) throw new Error('Location not found');
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const fetchForecast = async (cityOrCoords) => {
  try {
    let url = '';
    if (typeof cityOrCoords === 'string') {
      // If it's a city name, we use the /forecast endpoint
      url = `https://api.openweathermap.org/data/2.5/forecast?q=${cityOrCoords}&units=metric&appid=${API_KEY}`;
    } else {
      // If it's coordinates {lat, lon}
      url = `https://api.openweathermap.org/data/2.5/forecast?lat=${cityOrCoords.lat}&lon=${cityOrCoords.lon}&units=metric&appid=${API_KEY}`;
    }
    
    const response = await fetch(url);
    if (!response.ok) throw new Error('Forecast not found');
    return await response.json();
  } catch (error) {
    throw error;
  }
};

export const fetchCitySuggestions = async (query) => {
  try {
    // We use the Geocoding API to find cities matching the query
    const response = await fetch(
      `https://api.openweathermap.org/geo/1.0/direct?q=${query}&limit=5&appid=${API_KEY}`
    );
    if (!response.ok) throw new Error('Suggestions not found');
    return await response.json();
  } catch (error) {
    console.error("Autocomplete Error:", error);
    return [];
  }
};