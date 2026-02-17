import WeatherCard from './WeatherCard';

function WeatherList({ cities, onRemoveCity }) {
  if (!cities.length) {
    return <p className="empty-list">No cities added yet</p>;
  }

  return (
    <div className="cards-grid">
      {cities.map((city) => (
        <WeatherCard key={city.id} weather={city} onRemove={onRemoveCity} />
      ))}
    </div>
  );
}

export default WeatherList;
