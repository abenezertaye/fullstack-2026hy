import { useEffect, useState } from "react";
import axios from "axios";
import personService from "./services/persons";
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

    // UP TO THE IF STATEMENT WE'RE TRYING TO CHECK IF THE PERSON (NAME) ALREADY EXISTS IN THE PERSONS ARRAY
    if (!newName) {
      return;
    }

    const person = persons.find((person) => person.name === newName);

    if (person && newNumber) {
      updateNumber(person, newNumber);
      return;
    }

    // create a person object from the data
    const newPerson = {
      name: newName,
      number: newNumber,
    };

    // Add a (the) new "person" object to the database
    personService.create(newPerson).then((createdResponse) => {
      setPersons(persons.concat(createdResponse));
      setNewName(""); // make the input box empty
      setNewNumber(""); // same as above
    });
  };

  //Event handlers for the input elements
  const handleNewName = (event) => setNewName(event.target.value); // update the name state
  const handleNewNumber = (event) => setNewNumber(event.target.value); // update the number state
  const handleQuery = (event) => setQuery(event.target.value); // update the query state
  const handleDelete = (id) => {
    // handle the deletion of a "person"
    const confirm = window.confirm(
      "are you sure you want to delete this item?",
    );
    if (confirm) {
      personService
        .remove(id)
        .then((response) => {
          setPersons(persons.filter((person) => person.id !== id));
        })
        .catch((error) => {
          if (error.response?.status === 404) {
            alert(`the person was already deleted!`);
            setPersons(persons.filter((person) => person.id !== id));
          } else {
            alert("Something went wrong please try again!");
          }
        });
    }
  };

  const updateNumber = (person, newNumber) => {
    if (
      !window.confirm(
        "are you sure you want to update this person's phone no.?",
      )
    ) {
      return;
    }

    const changedPerson = { ...person, number: newNumber };

    personService.update(changedPerson.id, changedPerson).then((response) => {
      setPersons(
        persons.map((person) =>
          person.id === changedPerson.id ? response : person,
        ),
      );

      setNewName("");
      setNewNumber("");
    });
  };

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
      <Render queries={queries} handleDelete={handleDelete} />
    </div>
  );
};

export default App;
