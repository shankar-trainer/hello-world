# Node.js MVC Architecture Example

MVC stands for Model – View – Controller. It is a design pattern used to organize Node.js applications into separate layers.

- Model: Handles database operations and data.
- View: Handles the user interface (HTML or frontend).
- Controller: Handles requests, processes business logic, and returns responses.
- Routes: Define API endpoints and connect them to controllers.

## 1. Project structure

Let's create a Node.js MVC project using Express.js.

text

```text
node-mvc/
│
├── config/
│   └── db.js
│
├── models/
│   └── userModel.js
│
├── controllers/
│   └── userController.js
│
├── routes/
│   └── userRoutes.js
│
├── views/
│   └── users.ejs
│
├── app.js
└── package.json
```

## 2. Install dependencies

bash

```bash
mkdir node-mvc
cd node-mvc

npm init -y

npm install express ejs
```

## 3. Model (models/userModel.js)

The model manages application data.

javascript

```javascript
const users = [
    { id: 1, name: "Rahul", email: "rahul@gmail.com" },
    { id: 2, name: "Amit", email: "amit@gmail.com" }
];

class User {
    static getAll() {
        return users;
    }

    static getById(id) {
        return users.find(user => user.id === Number(id));
    }

    static create(data) {
        const newUser = {
            id: users.length + 1,
            name: data.name,
            email: data.email
        };

        users.push(newUser);
        return newUser;
    }
}

module.exports = User;
```

## 4. Controller (controllers/userController.js)

The controller handles incoming requests and communicates with the model.

javascript

```javascript
const User = require("../models/userModel");

exports.getUsers = (req, res) => {
    const users = User.getAll();

    res.render("users", { users });
};

exports.getUserById = (req, res) => {
    const user = User.getById(req.params.id);

    if (!user) {
        return res.status(404).send("User not found");
    }

    res.json(user);
};

exports.createUser = (req, res) => {
    const { name, email } = req.body;

    const user = User.create({ name, email });

    res.status(201).json({
        message: "User created successfully",
        data: user
    });
};
```

## 5. Routes (routes/userRoutes.js)

Routes connect URLs to controller functions.

javascript

```javascript
const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

router.get("/", userController.getUsers);

router.get("/:id", userController.getUserById);

router.post("/", userController.createUser);

module.exports = router;
```

## 6. View (views/users.ejs)

The view displays data to the user.

HTMLWrap linesCopy codePreview

```html
<!DOCTYPE html>
<html>
<head>
    <title>User List</title>
</head>
<body>

    <h1>User List</h1>

    <ul>
        <% users.forEach(user => { %>
            <li>
                <%= user.name %> - <%= user.email %>
            </li>
        <% }) %>
    </ul>

</body>
</html>
```

## 7. Main file (app.js)

This is the entry point of the application.

javascript

```javascript
const express = require("express");

const app = express();

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// View engine
app.set("view engine", "ejs");

// Routes
const userRoutes = require("./routes/userRoutes");

app.use("/users", userRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Node.js MVC Application");
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

## 8. Run the application

bash

```bash
node app.js
```

Open your browser:

| URL | Method | Description |
| --- | --- | --- |
| `http://localhost:3000/` | GET | Home page |
| `http://localhost:3000/users` | GET | Display all users |
| `http://localhost:3000/users/1` | GET | Get user by ID |
| `http://localhost:3000/users` | POST | Create a user |

For POST requests, send JSON:

json

```json
{
    "name": "Vikas",
    "email": "vikas@gmail.com"
}
```

## 9. How MVC works

Client / Browser

HTTP Request

Routes

Match URL and HTTP method

Controller

Handles request and business logic

Model

Reads / Writes database

View (EJS)

Generates HTML response

Client / Browser

Displays response

Note: For REST APIs, the controller can return JSON instead of rendering an EJS view.

## 10. Important MVC concepts

| Component | Responsibility |
| --- | --- |
| Model | Database queries |
| View | UI / HTML |
| Controller | Request handling |
| Routes | URL mapping |
| Middleware | Authentication, validation, etc. |
| Config | Database and application configuration |

My recommendation: After understanding this basic example, build a CRUD application with Node.js, Express.js, MongoDB, and Mongoose.

I can also show you a complete Node.js MVC CRUD project with MongoDB, including Create, Read, Update, Delete, and API testing with Postman.