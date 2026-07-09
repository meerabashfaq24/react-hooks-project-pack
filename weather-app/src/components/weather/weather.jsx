export default function Weather({ weatherData }) {
  if (!weatherData) return null;

  return (
    <div className="weather-card">
      <h2>{weatherData.name}</h2>

      <h1>{Math.round(weatherData.main.temp)}°C</h1>

      <h3>{weatherData.weather[0].main}</h3>

      <p>Humidity: {weatherData.main.humidity}%</p>

      <p>Wind Speed: {weatherData.wind.speed} m/s</p>
    </div>
  );
}