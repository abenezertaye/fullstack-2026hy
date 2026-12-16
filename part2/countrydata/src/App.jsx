import { useEffect, useState } from "react";
import axios from "axios";

const API_KEY = import.meta.env.VITE_WEATHER_KEY;

const Render = ({ country, handleCountry }) => {
  return (
    <li>
      {country.name.common}
      <button onClick={() => handleCountry(country)}>show</button>
    </li>
  );
};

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
        console.log(error);
      });
  }, [country]);

  if (!query) return null;
  if (Object.keys(country).length === 0) return;
  weather ? console.log(weather) : "he";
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
          <p>Loading Weather...</p>
        )}
        {weather?.weather[0]?.icon ? (
          <img
            src={`https://openweathermap.org/payload/api/media/file/${weather.weather[0].icon}.png`}
            alt=""
          />
        ) : (
          <p>Loading image...</p>
        )}

        {weather?.wind?.speed ? (
          <p>Temprature {weather.wind.speed} m/s</p>
        ) : (
          <p>Loading Weather...</p>
        )}
      </div>
    </div>
  );
};

const RenderAll = ({ countries, query, handleCountry }) => {
  if (!query) return null;
  if (countries.length > 10)
    return <div>Too many countries, specify another filter!</div>;
  if (countries.length === 1)
    return <CountryDetails country={countries[0]} query={query} />;
  return (
    <ul>
      {countries.map((country) => (
        <Render
          key={country.name.common}
          country={country}
          handleCountry={handleCountry}
        />
      ))}
    </ul>
  );
};

const App = () => {
  const [query, setQuery] = useState("");
  const [data, setData] = useState([]);
  const [country, setCountry] = useState({});

  useEffect(() => {
    axios
      .get(`https://studies.cs.helsinki.fi/restcountries/api/all`)
      .then((response) => {
        setData(response.data);
      })
      .catch((error) => {
        console.log(error);
      });
  }, []);

  const handleCountry = (country) => {
    setCountry(country);
  };
  const handleQuery = (event) => {
    setCountry([]);
    setQuery(event.target.value);
  };
  const queries = data.filter((country) =>
    country.name.common.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div>
      <div>
        find countries <input onChange={handleQuery} value={query} />
        {Object.keys(country).length === 0 ? (
          <RenderAll
            countries={queries}
            query={query}
            handleCountry={handleCountry}
          />
        ) : (
          <CountryDetails country={country} query={query} />
        )}
      </div>
    </div>
  );
};

export default App;
