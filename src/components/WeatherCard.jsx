import { useState } from 'react';
import { toFahrenheit, formatTime } from '../utils/helpers';

function WeatherCard({ weather, onRemove }) {
  const [isFahrenheit, setIsFahrenheit] = useState(false);

  const {
    id,
    name,
    sys,
    main,
    weather: conditions,
    wind,
    timezone,
    dt,
  } = weather;

  const visibility = weather.visibility; // meters
  const clouds = weather.clouds?.all;

  const temperature = isFahrenheit
    ? toFahrenheit(main.temp)
    : Math.round(main.temp);

  const unit = isFahrenheit ? '°F' : '°C';
  const cardStyle = {};
  const cardClass = 'weather-card';

  const handleRemove = () => onRemove(id);
  const toggleUnit = () => setIsFahrenheit((prev) => !prev);

  return (
    <div className={cardClass} style={cardStyle}>
      <div className="card-header">
        <h2 className="city-name">{name}, {sys.country}</h2>
        <div className="card-actions">
          <button
            title={isFahrenheit ? 'Switch to Celsius' : 'Switch to Fahrenheit'}
            aria-pressed={isFahrenheit}
            className="btn btn-toggle"
            onClick={toggleUnit}
          >
            {isFahrenheit ? '°C' : '°F'}
          </button>
          <button
            title="Remove city"
            className="btn btn-remove"
            onClick={handleRemove}
          >
            Remove
          </button>
        </div>
      </div>

      <p className="time">{formatTime(dt, timezone)}</p>

      <div className="detail-grid">
        <div className="left">
          <div className="main-row">
            <img className="weather-icon" src={`https://openweathermap.org/img/wn/${conditions[0].icon}@4x.png`} alt={conditions[0].description}/>  
            <div className="temp-block">
              <span className="temp-value">{temperature}</span>
              <span className="temp-unit">{unit}</span>
              <div className="feels">Feels like: {Math.round(main.feels_like)}{unit}</div>
            </div>
          </div>

          <p className="capitalize description">{conditions[0].description}</p>
        </div>

        <div className="right">
          <ul className="details-list">
            <li>
              <strong>Humidity:</strong>
              <div className="stat-line">
                <span className="stat-val">{main.humidity}%</span>
                <div className="humidity">
                  <div className="humidity-bar">
                    <div className="humidity-fill" style={{ width: `${main.humidity}%` }} />
                  </div>
                </div>
              </div>
            </li>
            <li><strong>Pressure:</strong> <span className="stat-val">{main.pressure} hPa</span></li>
            <li><strong>Wind:</strong> <span className="stat-val">{wind.speed} m/s</span></li>
            <li><strong>Clouds:</strong> <span className="stat-val">{clouds ?? '—'}%</span></li>
            <li><strong>Visibility:</strong> <span className="stat-val">{visibility ? `${(visibility/1000).toFixed(1)} km` : '—'}</span></li>
            <li><strong>Sunrise:</strong> <span className="stat-val">{formatTime(sys.sunrise, timezone)}</span></li>
            <li><strong>Sunset:</strong> <span className="stat-val">{formatTime(sys.sunset, timezone)}</span></li>
            <li><strong>Last update:</strong> <span className="stat-val">{formatTime(dt, timezone)}</span></li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default WeatherCard;