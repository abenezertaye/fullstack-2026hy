const Filter = ({query, handleQuery}) => {

  return (
    <div>
      <h2>Phonebook</h2>
      <div>
        filter shown with: <input value={query} onChange={handleQuery} />
      </div>
    </div>
  );
};

export default Filter;
