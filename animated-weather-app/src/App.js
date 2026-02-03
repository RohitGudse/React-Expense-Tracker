import React, { useState } from "react";
import SearchBox from "./components/SearchBox";
import WeatherCard from "./components/WeatherCard";
import "./styles/Weather.css";

const App = () => {
  const [weather, setWeather] = useState(null);

  return (
    <div className="app-container">
      <h1 className="title">🌦️ Animated Weather App</h1>

      <SearchBox setWeather={setWeather} />

      {weather && <WeatherCard weather={weather} />}
    </div>
  );
};

export default App;
