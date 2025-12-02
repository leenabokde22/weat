import React, { useState } from "react";

function App() {
  const [city, setCity] = useState("");
  const [weather, setWeather] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const apiKey = "d0417ccde2d5ca7c8760b0a271fd21f9";

  const getWeather = async () => {
    if (city.trim() === "") {
      setError("Please type a city name!");
      setWeather(null);
      return;
    }

    setLoading(true);
    setError("");
    setWeather(null);

   const url = `https://api.openweathermap.org/data/2.5/weather?units=metric&q=${city}&appid=${apiKey}`;


    try {
      const response = await fetch(url);
      const data = await response.json();

      if (data.cod === "404") {
        setError("City not found!");
        setWeather(null);
      } else if (data.cod === 401) {
        setError("API key invalid or expired!");
        setWeather(null);
      } else {
        setWeather(data);
        setError("");
      }
    } catch (err) {
      setError("Data fetch karne me error aaya!");
    }

    setLoading(false);
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "20px",
        background: "#f4f4f4",
      }}
    >
      <h2>Weather App</h2>

      <input
        type="text"
        placeholder="Enter City"
        value={city}
        onChange={(e) => setCity(e.target.value)}
        style={{ padding: "10px", width: "250px", fontSize: "16px" }}
      />

      <button
        onClick={getWeather}
        style={{
          padding: "10px 20px",
          fontSize: "16px",
          cursor: "pointer",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          borderRadius: "5px",
        }}
      >
        Get Weather
      </button>

      {loading && <h3>Loading...</h3>}

      {error && <h3 style={{ color: "red" }}>{error}</h3>}

      {weather && (
        <div
          style={{
            background: "white",
            padding: "20px",
            borderRadius: "10px",
            boxShadow: "0 0 10px rgba(0,0,0,0.2)",
            width: "300px",
            textAlign: "center",
          }}
        >
          <h3>{weather.name}</h3>
          <p>Temperature: {weather.main.temp}°C</p>
          <p>Humidity: {weather.main.humidity}%</p>
          <p>Weather: {weather.weather[0].description}</p>
        </div>
      )}
    </div>
  );
}

export default App;
