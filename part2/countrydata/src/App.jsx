import { useEffect, useState } from "react";
import axios from "axios";

import RenderAll from "./components/RenderAll"
import CountryDetails from "./components/CountryDetails"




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
        alert(`Couldn't retrieve data due to ${error.message}`)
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
