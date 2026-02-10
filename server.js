const express = require("express");
const app = express();

app.use(express.json());

let tasks = [];
let idCounter = 1;

/* ADD TASK */
app.post("/tasks", (req, res) => {
  const { title } = req.body;

  const newTask = {
    id: idCounter++,
    title,
    status: "not_done" // not_done | in_progress | done
  };

  tasks.push(newTask);
  res.json(newTask);
});

/* UPDATE TASK TITLE */
app.put("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { title } = req.body;

  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ msg: "Task not found" });

  task.title = title;
  res.json(task);
});

/* DELETE TASK */
app.delete("/tasks/:id", (req, res) => {
  const id = parseInt(req.params.id);
  tasks = tasks.filter(t => t.id !== id);
  res.json({ msg: "Deleted" });
});

/* MARK STATUS */
app.patch("/tasks/:id/status", (req, res) => {
  const id = parseInt(req.params.id);
  const { status } = req.body;

  const task = tasks.find(t => t.id === id);
  if (!task) return res.status(404).json({ msg: "Task not found" });

  task.status = status;
  res.json(task);
});

/* LIST ALL TASKS */
app.get("/tasks", (req, res) => {
  res.json(tasks);
});

/* DONE TASKS */
app.get("/tasks/done", (req, res) => {
  res.json(tasks.filter(t => t.status === "done"));
});

/* NOT DONE */
app.get("/tasks/notdone", (req, res) => {
  res.json(tasks.filter(t => t.status === "not_done"));
});

/* IN PROGRESS */
app.get("/tasks/progress", (req, res) => {
  res.json(tasks.filter(t => t.status === "in_progress"));
});

app.listen(3000, () => console.log("Server running on 3000"));
