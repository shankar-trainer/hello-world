**MVC in Express** separates an application into models for data and business logic, views for presentation, and controllers for handling requests and coordinating responses. Express is unopinionated, so teams can organize these parts by layer or group related files together by feature.


If you mean **MVC in Express.js**: MVC separates an app into **Models** (data), **Views** (what users see), and **Controllers** (request-handling logic).

A typical layout:

```text
my-app/
├── app.js
├── routes/
│   └── userRoutes.js
├── controllers/
│   └── userController.js
├── models/
│   └── userModel.js
└── views/
    └── users.ejs
```

Example request flow: `userRoutes.js` maps `/users` to a function in `userController.js`; the controller gets data from `userModel.js` and renders `users.ejs`.

Express doesn’t enforce MVC—you organize the project this way yourself.


Here’s a complete, minimal **Express.js MVC** app: a small in-memory task list with EJS views. Express routes connect URLs to handlers, and `res.render()` sends a rendered template to the browser. <citation src="1,2"></citation>

### 1. Create the project

```bash
mkdir express-mvc-demo
cd express-mvc-demo
npm init -y
npm install express ejs
```

Create this structure:

```text
express-mvc-demo/
├── app.js
├── controllers/
│   └── taskController.js
├── models/
│   └── taskModel.js
├── routes/
│   └── taskRoutes.js
└── views/
    └── tasks.ejs
```

### 2. Model — `models/taskModel.js`

The model stores and manages the task data. This example uses memory, so tasks reset when the server restarts.

```js
let tasks = [
  { id: 1, title: "Learn Express MVC", completed: false },
  { id: 2, title: "Build a small app", completed: true }
];

let nextId = 3;

function getAll() {
  return tasks;
}

function add(title) {
  const task = { id: nextId++, title, completed: false };
  tasks.push(task);
  return task;
}

function toggle(id) {
  const task = tasks.find((task) => task.id === Number(id));
  if (!task) return null;

  task.completed = !task.completed;
  return task;
}

function remove(id) {
  const originalLength = tasks.length;
  tasks = tasks.filter((task) => task.id !== Number(id));
  return tasks.length < originalLength;
}

module.exports = { getAll, add, toggle, remove };
```

### 3. Controller — `controllers/taskController.js`

The controller handles requests, calls the model, and chooses the response.

```js
const Task = require("../models/taskModel");

function list(req, res) {
  res.render("tasks", { tasks: Task.getAll() });
}

function create(req, res) {
  const title = req.body.title?.trim();

  if (title) {
    Task.add(title);
  }

  res.redirect("/tasks");
}

function toggle(req, res) {
  Task.toggle(req.params.id);
  res.redirect("/tasks");
}

function remove(req, res) {
  Task.remove(req.params.id);
  res.redirect("/tasks");
}

module.exports = { list, create, toggle, remove };
```

### 4. Routes — `routes/taskRoutes.js`

Routes map URLs and HTTP methods to controller functions. <citation src="1"></citation>

```js
const express = require("express");
const router = express.Router();
const taskController = require("../controllers/taskController");

router.get("/", taskController.list);
router.post("/", taskController.create);
router.post("/:id/toggle", taskController.toggle);
router.post("/:id/delete", taskController.remove);

module.exports = router;
```

### 5. View — `views/tasks.ejs`

EJS renders the task data as HTML. `<%= ... %>` escapes output, which is appropriate for displaying user-entered text. <citation src="2,4"></citation>

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>Tasks</title>
    <style>
      body { font: 16px sans-serif; max-width: 600px; margin: 40px auto; }
      li { margin: 12px 0; }
      .done { text-decoration: line-through; color: #666; }
      form { display: inline; }
    </style>
  </head>
  <body>
    <h1>Tasks</h1>

    <form action="/tasks" method="post">
      <label>
        New task:
        <input name="title" required maxlength="200">
      </label>
      <button type="submit">Add</button>
    </form>

    <ul>
      <% tasks.forEach((task) => { %>
        <li>
          <span class="<%= task.completed ? 'done' : '' %>">
            <%= task.title %>
          </span>

          <form action="/tasks/<%= task.id %>/toggle" method="post">
            <button type="submit">
              <%= task.completed ? "Undo" : "Complete" %>
            </button>
          </form>

          <form action="/tasks/<%= task.id %>/delete" method="post">
            <button type="submit">Delete</button>
          </form>
        </li>
      <% }) %>
    </ul>
  </body>
</html>
```

### 6. App entry point — `app.js`

```js
const express = require("express");
const path = require("path");
const taskRoutes = require("./routes/taskRoutes");

const app = express();

app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => res.redirect("/tasks"));
app.use("/tasks", taskRoutes);

const port = 3000;
app.listen(port, () => {
  console.log(`App running at http://localhost:${port}`);
});
```

### 7. Run it

```bash
node app.js
```

Open `http://localhost:3000`. The flow is **route → controller → model**, then the controller renders the **view**.