import { useState } from "react";

 function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);

  const API_KEY = "e5f340b2fac7d57853530ace8e14eec7";

  const getWeather = async () => {
    if (!city) return;

    const response = await fetch(
      `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`
    );

    const data = await response.json();

    setWeather(data);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        background: "#111",
        color: "white",
        padding: "40px",
        fontFamily: "Arial",
      }}
    >
      <h1>Weather App 🌦️</h1>

      {/* Input */}
      <input
        type="text"
        placeholder="Enter city"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{
          padding: "10px",
          width: "250px",
          marginRight: "10px",
        }}
      />

      {/* Button */}
      <button
        onClick={getWeather}
        style={{
          padding: "10px 20px",
          cursor: "pointer",
        }}
      >
        Search
      </button>

      {/* Weather Data */}
      {weather && weather.main && (
        <div
          style={{
            marginTop: "30px",
            background: "#222",
            padding: "20px",
            width: "300px",
            borderRadius: "10px",
          }}
        >
          <h2>{weather.name}</h2>

          <p>
            Temperature:
            {weather.main.temp}°C
          </p>

          <p>
            Weather:
            {weather.weather[0].main}
          </p>

          <p>
            Humidity:
            {weather.main.humidity}%
          </p>
        </div>
      )}
    </div>
  );
}
export default App;