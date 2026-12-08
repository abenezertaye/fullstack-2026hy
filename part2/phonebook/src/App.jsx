import { useEffect, useState } from "react";
import axios from "axios";
import personServices from "./services/persons";
import Form from "./components/Form";
import Filter from "./components/Filter";
import Render from "./components/Render";

const App = () => {
  const [persons, setPersons] = useState([]);
  const [newName, setNewName] = useState("");
  const [newNumber, setNewNumber] = useState("");
  const [query, setQuery] = useState("");

  const hook = () => {
    axios.get("http://localhost:3001/persons").then((response) => {
      const persons = response.data;
      setPersons(persons);
    });
  };

  useEffect(hook, []);

  const addPerson = (event) => {
    event.preventDefault();
    // UP TO THE IF STATEMENT WE'RE TRYING TO CHECK IF THE USER (NAME) ALREADY EXISTS IN THE PERSONS ARRAY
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
    // Add a (the) new "person" object to the database
    personServices.create(person).then((createdResponse) => {
      setPersons(persons.concat(createdResponse));
      setNewName("");
      setNewNumber("");
    });
  };

  //Event handlers for the input elements
  const handleNewName = (event) => setNewName(event.target.value);
  const handleNewNumber = (event) => setNewNumber(event.target.value);
  const handleQuery = (event) => setQuery(event.target.value);

  //CHOOSE THE SPECIFIC OBJECTS TO BE RENDERED
  const queries = persons.filter((person) =>
    person.name.toLowerCase().includes(query.toLowerCase()),
  );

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
