import { useState } from "react";

const Name = ({ name, number }) => <li>{name} {number}</li>

const App = () => {
  const [persons, setPersons] = useState([{ name: "Arto Hellas", number:"0911941003" }]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber]= useState("");

  const addPerson = (event) => {
    event.preventDefault();
    if (!newName) {
      return;
    }
    const found = persons.find((person) => person.name === newName);

    if (found) {
      return alert(`${newName} is already added to the phonebook!`);
    }

    const person = {
      name: newName,
      number: newNumber,
    };
    setPersons(persons.concat(person));
  };

  const handleNewName = (event) => setNewName(event.target.value);
  const handleNewNumber = (event) => setNewNumber(event.target.value);

  return (
    <div>
      <h2>Phonebook</h2>
      <form>
        <div>
          name: <input value={newName} onChange={handleNewName} />
        </div>
        <div>
          number: <input type="number" value={newNumber} onChange={handleNewNumber} />
        </div>
        <div>
          <button type="submit" onClick={addPerson}>
            add
          </button>
        </div>
      </form>
      <h2>Numbers</h2>
      {persons.map((person) => (
        <Name key={person.name} name={person.name} number={person.number} />
      ))}
    </div>
  );
};

export default App;
