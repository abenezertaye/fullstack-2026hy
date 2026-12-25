const express = require("express");
const morgan = require("morgan");
const cors = require("cors");
const app = express();

app.use(express.json());
app.use(cors());
morgan.token("type", (req, res) => JSON.stringify(req.body));
app.use(
  morgan(":method :url :status :res[content-length] - :response-time ms :type"),
);
app.use(express.static('dist'))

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
  console.log(persons)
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
app.delete("/api/persons/:id", (request, response) => {
  const id = request.params.id;
  const person = persons.find(p=> p.id === id)

  if(!person){
    return response.status(404).end()
  }
  persons = persons.filter((person) => person.id !== id);
  response.json(person);
});

//POST Requests
app.post("/api/persons", (request, response) => {
  const body = request.body;

  if (!body.name || !body.number) {
    return response.status(400).json({ error: "missing data entry" });
  }

  const name = persons.find((person) => person.name === body.name);

  if (name) {
    return response.status(400).json({
      error: "person already exists",
    });
  }

  const person = {
    id: String(Math.floor(Math.random() * 100000)),
    name: body.name,
    number: body.number,
  };

  persons = persons.concat(person);
  response.json(person);
});

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`Server listening at PORT ${PORT}`);
});
