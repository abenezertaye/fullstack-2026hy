import Name from './Name'


const Render = ({queries}) => {
  return (
    <>
      {queries.map((person) => (
        <Name key={person.name} name={person.name} number={person.number} />
      ))}
    </>
  )
};

export default Render;
