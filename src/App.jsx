
import { useState } from "react";
import "./App.css"; // Import CSS

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const getWeather = async () => {
    if (!city) return;
    setLoading(true);
    setError("");
    setWeather(null);

    try {
      // Step 1: Get coordinates
      const geoRes = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${city}`
      );
      const geoData = await geoRes.json();

      if (!geoData.results || geoData.results.length === 0) {
        setError("❌ City not found!");
        setLoading(false);
        return;
      }

      const { latitude, longitude, name, country } = geoData.results[0];

      // Step 2: Get weather (with timezone auto)
      const weatherRes = await fetch(
        `https://api.open-meteo.com/v1/forecast?latitude=${latitude}&longitude=${longitude}&current_weather=true&timezone=auto`
      );
      const weatherData = await weatherRes.json();

      setWeather({
        city: name,
        country,
        temp: weatherData.current_weather.temperature,
        wind: weatherData.current_weather.windspeed,
        time: weatherData.current_weather.time,
      });
    } catch (err) {
      setError("⚠️ Error fetching weather.");
    }

    setLoading(false);
  };

  return (
    <div className="app">
      <h1>🌤️ Weather Now</h1>

      <div className="input-box">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter city name"
        />
        <button onClick={getWeather}>Check</button>
      </div>

      {loading && <p>⏳ Loading...</p>}
      {error && <p className="error">{error}</p>}

      {weather && (
        <div className="weather-card">
          <h2>
            {weather.city}, {weather.country}
          </h2>
          <p>🌡️ Temperature: {weather.temp}°C</p>
          <p>💨 Wind: {weather.wind} km/h</p>
          <p>🕒 Local Time: {new Date(weather.time).toLocaleString()}</p>
        </div>
      )}
    </div>
  );
}

export default App;
