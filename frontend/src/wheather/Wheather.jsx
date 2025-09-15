import React, { useEffect, useState } from 'react';
import axios from 'axios';

const WeatherCard = () => {
  const [city, setCity] = useState("Modinagar");
  const [query, setQuery] = useState("Modinagar"); // for input field
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");

  const API_KEY = "05a796c5e1ef913ac4c8a72db58c8a01";

  useEffect(() => {
    const fetchWeather = async () => {
      try {
        const response = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
        );
        setWeather(response.data);
        setError("");
      } catch (err) {
        setError("Failed to fetch weather data. Check city name.");
        setWeather(null);
      }
    };

    if (city) {
      fetchWeather();
    }
  }, [city]);

  const handleSubmit = (e) => {
    e.preventDefault();
    setCity(query);
  };

  return (
    <div className="bg-[#F5F5DC] text-[#424242] p-6 rounded-xl shadow-md w-full max-w-sm mx-auto">
      <form onSubmit={handleSubmit} className="mb-4">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Enter city"
          className="w-full px-4 py-2 border rounded-xl mb-2 focus:outline-none focus:ring-2 focus:ring-green-500"
        />
        <button
          type="submit"
          className="w-full bg-green-600 text-white py-2 rounded-xl hover:bg-green-700 transition"
        >
          Get Weather
        </button>
      </form>

      {error && <p className="text-red-600">{error}</p>}
      {!error && weather && (
        <div>
          <h3 className="text-lg font-bold mb-2">{weather.name} Weather</h3>
          <p>🌡 Temp: {weather.main.temp}°C</p>
          <p>🌥 Condition: {weather.weather[0].description}</p>
          <p>💧 Humidity: {weather.main.humidity}%</p>
          <p>🌬 Wind: {weather.wind.speed} m/s</p>
        </div>
      )}
    </div>
  );
};

export default WeatherCard;
