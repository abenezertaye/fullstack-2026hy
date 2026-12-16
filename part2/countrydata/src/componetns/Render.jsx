const Render = ({ country, handleCountry }) => {
  return (
    <li>
      {country.name.common}
      <button onClick={() => handleCountry(country)}>show</button>
    </li>
  );
};

export default Render