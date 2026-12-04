Here’s a complete **Express MVC REST API** for tasks. It uses JSON rather than views, and keeps the **model**, **controller**, and **routes** separate. Express’s `express.json()` parses JSON request bodies, and `express.Router()` keeps endpoints modular. <citation src="1,2,3"></citation>

### Project structure

```text
express-mvc-rest/
├── app.js
├── controllers/
│   └── taskController.js
├── models/
│   └── taskModel.js
└── routes/
    └── taskRoutes.js
```

### Install and run

```bash
mkdir express-mvc-rest
cd express-mvc-rest
npm init -y
npm install express
```

Create the files below, then start the server:

```bash
node app.js
```

### `models/taskModel.js`

This in-memory model resets whenever the server restarts.

```js
let tasks = [
  { id: 1, title: "Learn Express MVC", completed: false },
  { id: 2, title: "Build a REST API", completed: true }
];

let nextId = 3;

function getAll() {
  return tasks;
}

function getById(id) {
  return tasks.find((task) => task.id === Number(id));
}

function create({ title, completed = false }) {
  const task = { id: nextId++, title, completed };
  tasks.push(task);
  return task;
}

function update(id, changes) {
  const task = getById(id);
  if (!task) return null;

  if (changes.title !== undefined) task.title = changes.title;
  if (changes.completed !== undefined) task.completed = changes.completed;

  return task;
}

function remove(id) {
  const index = tasks.findIndex((task) => task.id === Number(id));
  if (index === -1) return false;

  tasks.splice(index, 1);
  return true;
}

module.exports = { getAll, getById, create, update, remove };
```

### `controllers/taskController.js`

```js
const Task = require("../models/taskModel");

function list(req, res) {
  res.json(Task.getAll());
}

function getOne(req, res) {
  const task = Task.getById(req.params.id);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
}

function create(req, res) {
  const { title, completed } = req.body;

  if (typeof title !== "string" || !title.trim()) {
    return res.status(400).json({ error: "A non-empty title is required" });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be a boolean" });
  }

  const task = Task.create({
    title: title.trim(),
    ...(completed === undefined ? {} : { completed })
  });

  res.status(201).json(task);
}

function update(req, res) {
  const { title, completed } = req.body;

  if (
    title === undefined &&
    completed === undefined
  ) {
    return res.status(400).json({
      error: "Provide a title or completed field to update"
    });
  }

  if (title !== undefined && (typeof title !== "string" || !title.trim())) {
    return res.status(400).json({ error: "title must be a non-empty string" });
  }

  if (completed !== undefined && typeof completed !== "boolean") {
    return res.status(400).json({ error: "completed must be a boolean" });
  }

  const changes = {
    ...(title === undefined ? {} : { title: title.trim() }),
    ...(completed === undefined ? {} : { completed })
  };

  const task = Task.update(req.params.id, changes);

  if (!task) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.json(task);
}

function remove(req, res) {
  const deleted = Task.remove(req.params.id);

  if (!deleted) {
    return res.status(404).json({ error: "Task not found" });
  }

  res.status(204).end();
}

module.exports = { list, getOne, create, update, remove };
```

### `routes/taskRoutes.js`

```js
const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

router.get("/", taskController.list);
router.get("/:id", taskController.getOne);
router.post("/", taskController.create);
router.patch("/:id", taskController.update);
router.delete("/:id", taskController.remove);

module.exports = router;
```

### `app.js`

```js
const express = require("express");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.use(express.json());
app.use("/api/tasks", taskRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

const port = 3000;
app.listen(port, () => {
  console.log(`API running at http://localhost:${port}`);
});
```

### Try the endpoints

**List tasks**

```bash
curl http://localhost:3000/api/tasks
```

**Get one task**

```bash
curl http://localhost:3000/api/tasks/1
```

**Create a task**

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H "Content-Type: application/json" \
  -d '{"title":"Test the API"}'
```

**Update a task**

```bash
curl -X PATCH http://localhost:3000/api/tasks/1 \
  -H "Content-Type: application/json" \
  -d '{"completed":true}'
```

**Delete a task**

```bash
curl -X DELETE http://localhost:3000/api/tasks/1
```

The request flow is **route → controller → model**; the controller returns the result as JSON.