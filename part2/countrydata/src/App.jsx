import { useEffect, useState } from "react";
import axios from "axios";

const Render = ({ country, handleCountry }) => {
  return (
    <li>
      {country.name.common}
      <button onClick={() => handleCountry(country)}>show</button>
    </li>
  );
};

const CountryDetails = ({ country, query }) => {
  if (!query) return null;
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
    </div>
  );
};

const RenderAll = ({ countries, query, handleCountry }) => {
  if (!query) return null;
  if (countries.length > 10)
    return <div>Too many countries, specify another filter!</div>;
  if (countries.length === 1) return <CountryDetails country={countries[0]} />;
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
    console.log(country);
    setCountry(country);
  };
  const handleQuery = (event) => {
    setCountry([])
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
