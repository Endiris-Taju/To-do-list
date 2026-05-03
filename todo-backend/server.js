const express = require("express");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.json());

let todoList = []; // temporary (we will replace with DB later)

// GET all tasks
app.get("/todos", (req, res) => {
  res.json(todoList);
});

// ADD task
app.post("/todos", (req, res) => {
  const task = req.body;
  todoList.push(task);
  res.json({ message: "Task added" });
});

// DELETE task
app.delete("/todos/:index", (req, res) => {
  const index = req.params.index;
  todoList.splice(index, 1);
  res.json({ message: "Deleted" });
});

app.listen(3000, () => {
  console.log("Server running on http://localhost:3000");
});