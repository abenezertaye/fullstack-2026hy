import { useEffect, useState } from "react";
import axios from "axios";

import Form from "./components/Form";
import Filter from "./components/Filter";
import Render from "./components/Render";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [query, setQuery] = useState("");

  const hook = () => {
    axios
      .get("http://localhost:3001/persons")
      .then((response) => {
        const persons = response.data;
        setPersons(persons);
      });
  };

  useEffect(hook, []);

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
  const handleQuery = (event) => setQuery(event.target.value);

  const queries = persons.filter((person) => person.name.includes(query));

  return (
    <div>
      <Filter query={query} handleQuery={handleQuery} />
      <Form
        newName={newName}
        newNumber={newNumber}
        handleNewName={handleNewName}
        handleNewNumber={handleNewNumber}
        addPerson={addPerson}
      />
      <Render queries={queries} />
    </div>
  );
};

export default App;
