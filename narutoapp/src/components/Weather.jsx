import React, { useEffect, useState } from "react";
import axios from "axios";

function Weather({ city }) {
  const [data, setData] = useState(null);
  const apiKey = "7d966185878c0efb896f00f4410bb0ee"; // Replace with your OpenWeatherMap API key

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await axios.get(
          `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
        );
        setData(res.data);
      } catch {
        setData(null);
      }
    };
    fetchData();
  }, [city]);

  if (!data) return <p>🌫️ Searching for your weather chakra...</p>;

  const weatherCondition = data.weather[0].description;
  const temp = data.main.temp;
  const mood =
    temp > 30 ? "🔥 Hot like Naruto’s Rasengan!" :
    temp < 20 ? "❄️ Cool like Kakashi!" :
    "🌤️ Perfect ninja training weather!";

  return (
    <div className="weather-card">
      <h2>🏙️ {data.name}</h2>
      <p>🌡️ Temperature: {temp}°C</p>
      <p>☁️ Condition: {weatherCondition}</p>
      <p>💧 Humidity: {data.main.humidity}%</p>
      <p>🌪️ Wind: {data.wind.speed} m/s</p>
      <h3 className="mood">{mood}</h3>
    </div>
  );
}

export default Weather;
