# Express.js MVC Architecture with JSON Server

You can use Express.js with the MVC (Model-View-Controller) pattern and JSON Server to build a simple REST API.

Let's understand how to structure the project and implement CRUD operations.

## 1. What is MVC?

MVC stands for:

- Model: Handles data and database operations.
- View: Handles the user interface or response representation (JSON in REST APIs).
- Controller: Handles request logic and communicates between Model and View.
- Routes: Define API endpoints and connect them to controllers.

## 2. Project structure

text

```text
express-mvc/
│
├── db.json
├── package.json
│
└── src/
    ├── app.js
    │
    ├── models/
    │   └── userModel.js
    │
    ├── controllers/
    │   └── userController.js
    │
    └── routes/
        └── userRoutes.js
```

## 3. Install dependencies

bash

```bash
npm init -y

npm install express axios

npm install --save-dev json-server nodemon
```

## 4. Create JSON database

db.json

json

```json
{
  "users": [
    {
      "id": "1",
      "name": "Rahul",
      "email": "rahul@gmail.com"
    },
    {
      "id": "2",
      "name": "Amit",
      "email": "amit@gmail.com"
    }
  ]
}
```

## 5. Configure package.json

Add scripts:

json

```json
{
  "scripts": {
    "start": "node src/app.js",
    "dev": "nodemon src/app.js",
    "json-server": "json-server db.json --port 3001"
  }
}
```

## 6. Model – userModel.js

The Model communicates with JSON Server using Axios.

javascript

```javascript
const axios = require("axios");

const API = "http://localhost:3001/users";

exports.getAllUsers = async () => {
    const response = await axios.get(API);
    return response.data;
};

exports.getUserById = async (id) => {
    const response = await axios.get(`${API}/${id}`);
    return response.data;
};

exports.createUser = async (user) => {
    const response = await axios.post(API, user);
    return response.data;
};

exports.updateUser = async (id, user) => {
    const response = await axios.put(`${API}/${id}`, user);
    return response.data;
};

exports.deleteUser = async (id) => {
    const response = await axios.delete(`${API}/${id}`);
    return response.data;
};
```

## 7. Controller – userController.js

The Controller handles incoming requests and sends responses.

javascript

```javascript
const User = require("../models/userModel");

// Get all users
exports.getUsers = async (req, res) => {
    try {
        const users = await User.getAllUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Get user by ID
exports.getUser = async (req, res) => {
    try {
        const user = await User.getUserById(req.params.id);
        res.json(user);
    } catch (error) {
        res.status(404).json({ message: "User not found" });
    }
};

// Create user
exports.createUser = async (req, res) => {
    try {
        const user = await User.createUser(req.body);
        res.status(201).json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Update user
exports.updateUser = async (req, res) => {
    try {
        const user = await User.updateUser(
            req.params.id,
            req.body
        );
        res.json(user);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

// Delete user
exports.deleteUser = async (req, res) => {
    try {
        await User.deleteUser(req.params.id);
        res.json({ message: "User deleted successfully" });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
```

## 8. Routes – userRoutes.js

javascript

```javascript
const express = require("express");
const router = express.Router();

const userController = require("../controllers/userController");

router.get("/", userController.getUsers);

router.get("/:id", userController.getUser);

router.post("/", userController.createUser);

router.put("/:id", userController.updateUser);

router.delete("/:id", userController.deleteUser);

module.exports = router;
```

## 9. Main application – app.js

javascript

```javascript
const express = require("express");

const app = express();

const userRoutes = require("./routes/userRoutes");

app.use(express.json());

app.use("/api/users", userRoutes);

app.get("/", (req, res) => {
    res.send("Express MVC API is running");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});
```

## 10. Run the project

Open two terminals.

Terminal 1 – Start JSON Server

bash

```bash
npm run json-server
```

JSON Server runningtext

```text
http://localhost:3001/users
```

Terminal 2 – Start Express Server

bash

```bash
npm run dev
```

Express runningtext

```text
http://localhost:3000
```

## 11. Test CRUD APIs using Postman

| Method | Endpoint | Operation |
| --- | --- | --- |
| GET | `/api/users` | Get all users |
| GET | `/api/users/1` | Get user by ID |
| POST | `/api/users` | Create user |
| PUT | `/api/users/1` | Update user |
| DELETE | `/api/users/1` | Delete user |

POST request body:

json

```json
{
    "name": "Priya",
    "email": "priya@gmail.com"
}
```

## 12. How MVC works

Client / Postman

HTTP Request

Routes

userRoutes.js

Controller

userController.js

Model

userModel.js (Axios)

JSON Server

db.json – Data storage

Important: JSON Server is acting as a mock REST API/database here. Express is your main backend application, and Axios connects the Model to JSON Server.

This is useful for learning MVC and building frontend projects before connecting a real database such as MongoDB or MySQL.

I can also show you a complete Express.js MVC project with JSON Server, authentication, validation, and CRUD operations step by step.


====================================================================================================


Great question\! The main difference is where your database runs and how your application communicates with it.

The important thing to understand is that Axios is used for HTTP requests, not specifically for databases.

## 1. Why did we use Axios with JSON Server?

In our previous project, we had two separate servers:

- Express.js running on port `3000`.
- JSON Server running on port `3001`.

Express cannot directly access JSON Server's data. It needs to send HTTP requests to JSON Server.

That's why we use Axios.

javascript

```javascript
const axios = require("axios");

const API = "http://localhost:3001/users";

// Get users
const getUsers = async () => {
    const response = await axios.get(API);
    return response.data;
};
```

Here, Axios sends an HTTP GET request to JSON Server.

## 2. Why don't we use Axios with MongoDB?

MongoDB generally connects directly to Node.js through a database driver or ODM such as Mongoose.

For example:

bash

```bash
npm install mongoose
```

Connection:

javascript

```javascript
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/mydatabase")
    .then(() => console.log("MongoDB Connected"))
    .catch(err => console.log(err));
```

Model:

javascript

```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: String,
    email: String
});

module.exports = mongoose.model("User", userSchema);
```

Controller:

javascript

```javascript
const User = require("../models/userModel");

exports.getUsers = async (req, res) => {
    const users = await User.find();
    res.json(users);
};
```

No Axios is required because Mongoose communicates directly with MongoDB using the MongoDB database protocol.

## 3. Does MySQL require Axios?

No\! MySQL also does not require Axios.

Just like MongoDB, Node.js can connect directly to MySQL using a database driver.

Install:

bash

```bash
npm install mysql2
```

Database connection:

javascript

```javascript
const mysql = require("mysql2/promise");

const db = mysql.createPool({
    host: "localhost",
    user: "root",
    password: "",
    database: "mydatabase"
});

module.exports = db;
```

Model:

javascript

```javascript
const db = require("../config/db");

exports.getUsers = async () => {
    const [rows] = await db.query("SELECT * FROM users");
    return rows;
};
```

Controller:

javascript

```javascript
const User = require("../models/userModel");

exports.getUsers = async (req, res) => {
    try {
        const users = await User.getUsers();
        res.json(users);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};
```

## 4. Understand the difference

| Database | Package | Axios required? |
| --- | --- | --- |
| JSON Server | Axios | Yes, in our separate-server setup |
| MongoDB | Mongoose | No |
| MongoDB | MongoDB Driver | No |
| MySQL | mysql2 | No |
| PostgreSQL | pg | No |

## 5. Understand the architecture

## JSON Server architecture

Express Controller

Model (Axios)

HTTP Request

JSON Server

db.json

## MongoDB / MySQL architecture

Express Controller

Model (Mongoose / mysql2)

Database Driver

MongoDB / MySQL

## 6. Remember this simple rule

- Axios: Communicates with another server through HTTP.
- Mongoose: Communicates with MongoDB.
- mysql2: Communicates with MySQL.
- pg: Communicates with PostgreSQL.

You can also use Axios with MongoDB or MySQL if you expose the database operations through a separate REST API server. It is simply not necessary when your Express application connects directly to the database.

My recommendation: Learn Express MVC with JSON Server first, then replace the Axios Model with Mongoose or mysql2. Your Routes and Controllers can largely remain the same.