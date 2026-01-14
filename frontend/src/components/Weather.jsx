import { useEffect, useState } from "react";
import WeatherService from "../services/WeatherService";
import style from "./Weather.module.css";

export default function Weather({
  city,
  onWeatherUpdate,
  refreshInterval = 60000,
}) {
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    async function fetchWeather() {
      try {
        console.log("Fetch Weather for:", city);
        const data = await WeatherService.getWeather(city);
        console.log("Weather data:", data);
        setWeather(data);
        if (onWeatherUpdate) onWeatherUpdate(data);
        console.log("Weather fetched:", data);
      } catch (err) {
        console.log("Weather fetch error:", err);
        setError(err.message);
      }
    }

    fetchWeather();

    const intervalId = setInterval(fetchWeather, refreshInterval);
    return () => {
      clearInterval(intervalId);
    };
  }, [city, refreshInterval, onWeatherUpdate]);

  if (error) return <p>Error: {error}</p>;
  if (!weather) return <p>Loading weather ...</p>;

  const condition = weather.current.condition.text.toLowerCase();
  const isRainy = condition.includes("rain") || condition.includes("showers");

  return (
    <div className={style.weatherWidget}>
      <div className={style.currentBlock}>
        <h2 className={style.cityName}>{city}</h2>
        <div className={style.weatherMain}>
          <img
            src={weather.current.condition.icon}
            alt={weather.current.condition.text}
          />
          <span className={style.temp}>{weather.current.temp_c}°C</span>
        </div>
        <p className={style.condition}>{weather.current.condition.text}</p>
      </div>

      <div className={style.forecastStrip}>
        {weather.forecast.forecastday.slice(1, 6).map((day, index) => (
          <div key={index} className={style.forecastCard}>
            <p className={style.dayLabel}>
              {new Date(day.date).toLocaleDateString("en-US", {
                weekday: "short",
              })}
            </p>
            <img src={day.day.condition.icon} alt={day.day.condition.text} />
            <span className={style.tempRange}>
              {day.day.maxtemp_c}° / {day.day.mintemp_c}°
            </span>
            <p className={style.conditionText}>{day.day.condition.text}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
