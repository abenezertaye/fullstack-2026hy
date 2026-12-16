import { useEffect, useState } from "react";
import axios from "axios";


const API_KEY = import.meta.env.VITE_WEATHER_KEY;

const CountryDetails = ({ country, query }) => {
  const [weather, setWeather] = useState(null);

  useEffect(() => {
    if (!country?.capital) return;
    axios
      .get(
        `https://api.openweathermap.org/data/2.5/weather?q=${country.capital}&appid=${API_KEY}&units=metric`,
      )
      .then((response) => setWeather(response.data))
      .catch((error) => {
        alert(`Couldn't retrieve data due to ${error.message}`)

      });
  }, [country]);

  if (!query) return null;
  if (Object.keys(country).length === 0) return;
  return (
    <div>
      <div>
        <h1>{country.name.common}</h1>
        <li>Capital: {country.capital}</li>
        <li>Area: {country.area}</li>
      </div>

      <div>
        <h2>Languages:</h2>
        <ul>
          {Object.values(country.languages).map((lang) => (
            <li key={lang}>{lang}</li>
          ))}
        </ul>
      </div>

      <div>
        <img src={country.flags.png} alt={country.flags.alt} />
      </div>

      <div>
        <h2>Weather in {country.capital}</h2>
        {weather?.main ? (
          <p>Temprature {weather.main.temp} Celsius</p>
        ) : (
          <p>Loading Temprature...</p>
        )}
        {weather?.weather[0]?.icon ? (
          <img
            src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
            alt=""
          />
        ) : (
          <p>Loading Image...</p>
        )}

        {weather?.wind?.speed ? (
          <p>Wind {weather.wind.speed} m/s</p>
        ) : (
          <p>Loading wind speed...</p>
        )}
      </div>
    </div>
  );
};

export default CountryDetails