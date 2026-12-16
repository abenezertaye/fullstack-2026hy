import CountryDetails from "./CountryDetails";
import Render from "../componetns/Render";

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

export default RenderAll