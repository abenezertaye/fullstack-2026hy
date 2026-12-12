import Person from './Person'

const Render = ({queries, handleDelete}) => {
  return (
    <div>
      {queries.map((person) => (
        <Person key={person.id} person={person} handleDelete={handleDelete} />
      ))}
      <button>delete</button>
    </div>
  )
};

export default Render;
