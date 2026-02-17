import SearchBar from "./components/SearchBar";
import WeatherDisplay from "./components/WeatherDisplay";
import useWeather from "./hooks/useWeather";
import "./App.css";

function App() {
  //custom hook
  const { cities, status, searchWeather, removeCity } = useWeather();

  return (
    <div className="app-container">
      <header className="app-header">
        <div>
          <h1 className="app-name">Systems Limited Weather Dashboard</h1>
          <p className="subtitle">
            Local & global forecasts — Just Type your City
          </p>
        </div>
      </header>

      <main className="app-main">
        <SearchBar onSearch={searchWeather} />
        <WeatherDisplay
          status={status}
          cities={cities}
          onRemoveCity={removeCity}
        />
      </main>
    </div>
  );
}

export default App;
