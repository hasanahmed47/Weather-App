import { useEffect, useState } from "react";
import { fetchWeatherByCity, fetchWeatherByCoords } from "../services/weatherApi";
import { getLocationByGPS, getLocationByIP } from "../services/locationService";

//custom react hook
export default function useWeather() {
  const [cities, setCities] = useState([]);
  const [status, setStatus] = useState("idle");


  //check if city already exists
  const addCityOnce = (data) => {
    setCities((prev) =>
      prev.some((city) => city.id === data.id) ? prev : [data, ...prev]
    );
  };

  //from weatherApi
  const fetchWeather = async (location) => {
    if (location.lat && location.lon) {
      return fetchWeatherByCoords(location.lat, location.lon);
    }
    return fetchWeatherByCity(location.city);
  };

  //it searches the weather when user types it
  const searchWeather = async (city) => {
    if (!city) return;
    try {
      setStatus("loading");
      addCityOnce(await fetchWeatherByCity(city));
      setStatus("idle");
    } catch {
      setStatus("error");
    }
  };

  // removes the city
  const removeCity = (id) => {
    setCities((prev) => prev.filter((c) => c.id !== id));
  };


  // this shows the default location weather
  useEffect(() => {
    const init = async () => {
      setStatus("loading");

      try {
        const location =
          (await getLocationByGPS().catch(() => null)) ||
          (await getLocationByIP());

        const data = await fetchWeather(location);
        addCityOnce(data);
      } catch (err) {
        console.error("Init failed", err);
      } finally {
        setStatus("idle");
      }
    };

    init();
  }, []);

  return { cities, status, searchWeather, removeCity };
}
