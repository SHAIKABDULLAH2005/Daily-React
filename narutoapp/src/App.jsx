import React, { useState } from "react";
import Weather from "./components/Weather";
import "./App.css";

function App() {
  const [city, setCity] = useState("");
  const [search, setSearch] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    setSearch(city);
  };

  return (
    <div className="naruto-app">
      <h1>🍃 Hidden Leaf Weather App 🌤️</h1>
      <p className="quote">"Hard work is worthless for those that don’t believe in themselves." – Naruto Uzumaki</p>

      <form onSubmit={handleSubmit} className="search-box">
        <input
          type="text"
          value={city}
          onChange={(e) => setCity(e.target.value)}
          placeholder="Enter your village name..."
        />
        <button type="submit">Summon Weather Jutsu 🔮</button>
      </form>

      {search && <Weather city={search} />}
    </div>
  );
}

export default App;
