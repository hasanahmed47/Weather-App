import WeatherCard from './WeatherCard';

function WeatherDisplay({ status, cities, onRemoveCity }) {
  const current = cities && cities.length ? cities[0] : null;

  return (
    <section className="display-area">
      {status === 'loading' && <div className="status-message">Loading weather data...</div>}
      {status === 'error' && <div className="status-message-error">City not found. Try again.</div>}

      {!current && status === 'idle' && (
        <div className="empty-state">No cities yet — search to add a location.</div>
      )}

      {current && (
        <div className="detail-card">
          <WeatherCard weather={current} onRemove={onRemoveCity} />
        </div>
      )}
    </section>
  );
}

export default WeatherDisplay;