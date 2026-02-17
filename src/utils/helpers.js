export const toFahrenheit = (celsius) => {
  if (typeof celsius !== 'number') return celsius;
  return Math.round((celsius * 9) / 5 + 32);
};

export const toCelsius = (fahrenheit) => {
  if (typeof fahrenheit !== 'number') return fahrenheit;
  return Math.round(((fahrenheit - 32) * 5) / 9);
};

//using the timezone offset returned by OpenWeather (seconds)
export const formatTime = (unixSeconds, tzOffset = 0) => {
  if (!unixSeconds) return '';

  const date = new Date((unixSeconds + tzOffset) * 1000);
  const pad = (num) => String(num).padStart(2, '0');

  return `${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())}`;
};


// weather condition code OpenWeather
// Background images removed: UI no longer uses image assets for weather scenes.



