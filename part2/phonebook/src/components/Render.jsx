import Person from './Person'

const Render = ({queries, handleDelete}) => {
  return (
    <div>
      <h2>Numbers</h2>
      {queries.map((person) => (
        <Person key={person.id} person={person} handleDelete={handleDelete} />
      ))}
    </div>
  )
};

export default Render;
