import React from "react";

const WeatherCard = ({ weather }) => {
  return (
    <div className="weather-card fade-in">
      <h2>{weather.name}</h2>
      <p className="temp">{Math.round(weather.main.temp)}°C</p>
      <p className="desc">{weather.weather[0].description}</p>

      <div className="details">
        <span>💧 Humidity: {weather.main.humidity}%</span>
        <span>🌬️ Wind: {weather.wind.speed} m/s</span>
      </div>
    </div>
  );
};

export default WeatherCard;
