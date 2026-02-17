// get location by gps
export const getLocationByGPS = () =>
  new Promise((resolve, reject) => {
    if (!navigator.geolocation) return reject();
    console.log(getLocationByGPS);
    

    navigator.geolocation.getCurrentPosition(
      ({ coords }) =>
        resolve({ lat: coords.latitude, lon: coords.longitude }),
      reject,
      { timeout: 8000 }
    );
  });



  //get location by IP
export const getLocationByIP = async () => {
  const res = await fetch("https://ipapi.co/json/");
  if (!res.ok) throw new Error();

  const { latitude, longitude, city } = await res.json();

  if (latitude && longitude) return { lat: latitude, lon: longitude };
  if (city) return { city };

  throw new Error();
};
