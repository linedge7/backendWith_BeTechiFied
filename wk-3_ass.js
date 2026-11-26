const express = require("express");
const app = express();
app.use(express.json()); // Parse JSON bodies

let todos = [
  { id: 1, task: "Learn Node.js", completed: false },
  { id: 2, task: "Build CRUD API", completed: false },
  { id: 3, task: "PATCH My CRUD API", completed: true },
  { id: 4, task: "Build Web App", completed: true },
];

// GET All – Read
app.get("/todos", (req, res) => {
  res.status(200).json(todos); // Send array as JSON
});

// ######################### ASSIGNMENT ############################

// GET All – Read
app.get("/todo/:id", (req, res) => { 
  // task 1
  const id = Number(req.params.id);
  const todo = todos.find((t) => {
    return t.id === id;
  });
  res.status(200).json(todo); // Send array as JSON
});

// creating new app get method that filters and return a jason data of all active unfinished task
app.get("/todos/active", (req, res) => { 
  // task 2
  const activeTodo = todos.filter((task) => task.completed === false);
  console.log(activeTodo);
  res.status(200).json({ ...activeTodo });
});

// POST New – Create
app.post("/todos", (req, res) => {
  // task 3
  const { task, completed } = req.body; // assignment require field.
  if (!task) {
    return res.status(404).json("Please enter task");
  }

  const newTodo = { id: todos.length + 1, ...req.body }; // Auto-ID
  todos.push(newTodo);
  res.status(201).json(newTodo); // Echo back
});

//__________________________________________________________________

// POST New – Create
app.post("/todos", (req, res) => {
  const newTodo = { id: todos.length + 1, ...req.body }; // Auto-ID
  todos.push(newTodo);
  res.status(201).json(newTodo); // Echo back
});

// PATCH Update – Partial
app.patch("/todos/:id", (req, res) => {
  const todo = todos.find((t) => t.id === parseInt(req.params.id)); // Array.find()
  if (!todo) return res.status(404).json({ message: "Todo not found" });
  Object.assign(todo, req.body); // Merge: e.g., {completed: true}
  res.status(200).json(todo);
});

// DELETE Remove
app.delete("/todos/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const initialLength = todos.length;
  todos = todos.filter((t) => t.id !== id); // Array.filter() – non-destructive
  if (todos.length === initialLength)
    return res.status(404).json({ error: "Not found" });
  res.status(204).send(); // Silent success
});

app.get("/todos/completed", (req, res) => {
  const completed = todos.filter((t) => t.completed);
  res.json(completed); // Custom Read!
});

app.use((err, req, res, next) => {
  res.status(500).json({ error: "Server error!" });
});

const PORT = 3002;
app.listen(PORT, () => console.log(`Server on port ${PORT}`));
