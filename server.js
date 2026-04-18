require("dotenv").config(); // Insstantiate dotenv library
const express = require("express");

const app = express();
const port = process.env.PORT;

// Inbuilt Express Middleware to parse client request json to javascript object and make available for the server
app.use(express.json());

// Creating my own custom middleware to log client request.
app.use((req, res, next) => {
  // Log the request from client
  console.log(`${req.method} ${req.url}  ${new Date()}`);
  next(); // Pass to the next handler (required)
});

app.use((req, res, next) => {
  console.log("Hello I'm the 3rd middleware");
  next();
});

app.get("/", (req, res) => {
  res.send("Hello from express, using nodemon");
});

app.post("/register", (req, res) => {
  const { name, email } = req.body;
  if (!name || !email) {
    return res.status(400).json({ error: "Missing field" });
  }

  res.status(201).json({ mesage: `Registered ${name}  ${email}` });
});

// Access params from client request
app.get("/user/:id", (req, res) => {
  console.log(req.params.id);
  res.send(req.params.id);
});

// Access query from client request
app.get("/search", (req, res) => {
  const name = req.query.name;
  console.log("Query string is :", name);
  res.send(name);
});

app.post("/echo", (req, res) => {
  console.log(req.body);
  res.json({ echoed: req.body });
});

app.listen(port, () => {
  console.log(`App listening at port ${port}`);
});
