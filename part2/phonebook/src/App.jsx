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
    // UP TO THE IF STATEMENT WE'RE TRYING TO CHECK IF THE PERSON (NAME) ALREADY EXISTS IN THE PERSONS ARRAY
    if (!newName) {
      return;
    }
    const found = persons.find((person) => person.name === newName);

    if (found) {
      return alert(`${newName} is already added to the phonebook!`);
    }

    // create a person object from the data
    const person = {
      name: newName,
      number: newNumber,
    };

    // Add a (the) new "person" object to the database
    personServices.create(person).then((createdResponse) => {
      setPersons(persons.concat(createdResponse));
      setNewName(""); // make the input box empty
      setNewNumber(""); // same as above
    });
  };

  //Event handlers for the input elements
  const handleNewName = (event) => setNewName(event.target.value);// update the name state 
  const handleNewNumber = (event) => setNewNumber(event.target.value); // update the number state 
  const handleQuery = (event) => setQuery(event.target.value); // update the query state 
  const handleDelete = (id) => { // handle the deletion of a "person"
    const confirm = window.confirm(
      "are you sure you want to delete this item?",
    );
    if (confirm) {
      personServices.remove(id).then((response) => {
        if (response.status === 200) {
          setPersons(persons.filter((person) => person.id !== id));
          console.log(
            "is the data in 'persons?'",
            persons.includes(response.data),
          );
        } else {
          alert("Unable to delete the person, please try again!");
        }
      });
    }
    console.log("hey nigga your id is: ", id);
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
