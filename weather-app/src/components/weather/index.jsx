import { useEffect, useState } from "react";
import "./styles.css";
import Search from "./search";
import Weather from "./weather";
import API_KEY from "../../constants";

export default function WeatherApp() {
  const [search, setSearch] = useState("London");
  const [weatherData, setWeatherData] = useState(null);

  async function fetchWeather(city) {
    try {
      const response = await fetch(
        `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
      );

      const data = await response.json();

      if (data.cod === 200) {
        setWeatherData(data);
      }
    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchWeather("London");
  }, []);

  function handleSearch() {
    if (search.trim()) {
      fetchWeather(search);
    }
  }

  return (
    <div className="weather-app">
      <Search
        search={search}
        setSearch={setSearch}
        handleSearch={handleSearch}
      />

      <Weather weatherData={weatherData} />
    </div>
  );
}