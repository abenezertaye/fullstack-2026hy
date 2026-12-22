const express = require("express");
const app = express();

let persons = [
  {
    id: "1",
    name: "Arto Hellas",
    number: "040-123456",
  },
  {
    id: "2",
    name: "Ada Lovelace",
    number: "39-44-5323523",
  },
  {
    id: "3",
    name: "Dan Abramov",
    number: "12-43-234345",
  },
  {
    id: "4",
    name: "Mary Poppendieck",
    number: "39-23-6423122",
  },
];

//GET Requests

app.get("/", (request, response) => {
  response.send("<h1>Phonebook</h1>");
});

app.get("/api/persons", (request, response) => {
  response.json(persons);
});

app.get("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  const person = persons.find((person) => person.id === `${id}`);
  if (person) {
    response.send(`
      <p>Name: ${person.name}</p>
      <p>Phone no.: ${person.number}</p>
    `);
  } else {
    response.status(404).end();
  }
});

app.get("/api/info", (request, response) => {
  //create time variables
  const now = new Date();
  const localDate = now.toDateString();
  const localTime = now.toTimeString();
  //send the response
  response.send(
    `<p>Phonebook has info for ${persons.length} people.</p>
    <p>${localDate} ${localTime}</p>`,
  );
});

// delete requests
app.delete('/api/persons/:id', (request, response)=>{
  const id = request.params.id
  persons = persons.filter(person=>person.id !== id)
  response.status(204).end()
})

const PORT = 3001;

app.listen(PORT, () => {
  console.log(`Server listening at PORT ${PORT}`);
});
