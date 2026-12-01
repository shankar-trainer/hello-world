# Express.js MVC with MySQL – Complete CRUD Project

Let's build a complete Express.js MVC application with MySQL without Axios.

In this project:

- Express.js handles API requests.
- MVC organizes the application.
- MySQL stores the data.
- `mysql2` connects Node.js to MySQL.
- Postman tests the CRUD APIs.

## 1. Project structure

Create a project named `express-mvc-mysql`.

text

```text
express-mvc-mysql/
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
├── app.js
│
└── package.json
```

## 2. Install packages

bash

```bash
npm init -y

npm install express mysql2 dotenv

npm install --save-dev nodemon
```

Packages explanation:

| Package | Purpose |
| --- | --- |
| express | Backend framework |
| mysql2 | MySQL database connection |
| dotenv | Environment variables |
| nodemon | Automatically restarts server |

## 3. Create MySQL database

Open MySQL Workbench or phpMyAdmin and execute:

sql

```sql
CREATE DATABASE express_mvc;

USE express_mvc;

CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    age INT
);
```

Insert sample data:

sql

```sql
INSERT INTO users (name, email, age)
VALUES
('Rahul', 'rahul@gmail.com', 22),
('Amit', 'amit@gmail.com', 25),
('Priya', 'priya@gmail.com', 21);
```

## 4. Database connection – config/db.js

This file connects Express/Node.js with MySQL.

javascript

```javascript
const mysql = require("mysql2/promise");
require("dotenv").config();

const db = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    waitForConnections: true,
    connectionLimit: 10
});

module.exports = db;
```

Create a `.env` file in the root directory:

env

```env
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=
DB_NAME=express_mvc

PORT=3000
```

Change the database password according to your MySQL configuration.

## 5. Model – models/userModel.js

The Model handles all database queries.

javascript

```javascript
const db = require("../config/db");

// Get all users
exports.getAllUsers = async () => {
    const [rows] = await db.query(
        "SELECT * FROM users"
    );

    return rows;
};

// Get user by ID
exports.getUserById = async (id) => {
    const [rows] = await db.query(
        "SELECT * FROM users WHERE id = ?",
        [id]
    );

    return rows[0];
};

// Create user
exports.createUser = async (user) => {
    const { name, email, age } = user;

    const [result] = await db.query(
        "INSERT INTO users (name, email, age) VALUES (?, ?, ?)",
        [name, email, age]
    );

    return {
        id: result.insertId,
        name,
        email,
        age
    };
};

// Update user
exports.updateUser = async (id, user) => {
    const { name, email, age } = user;

    const [result] = await db.query(
        "UPDATE users SET name = ?, email = ?, age = ? WHERE id = ?",
        [name, email, age, id]
    );

    return result;
};

// Delete user
exports.deleteUser = async (id) => {
    const [result] = await db.query(
        "DELETE FROM users WHERE id = ?",
        [id]
    );

    return result;
};
```

Important: The `?` placeholders are used for parameterized queries, helping prevent SQL injection.

## 6. Controller – controllers/userController.js

The Controller receives requests, calls the Model, and sends responses.

javascript

```javascript
const User = require("../models/userModel");

// GET all users
exports.getUsers = async (req, res) => {
    try {
        const users = await User.getAllUsers();

        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// GET user by ID
exports.getUser = async (req, res) => {
    try {
        const user = await User.getUserById(req.params.id);

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.status(200).json(user);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// CREATE user
exports.createUser = async (req, res) => {
    try {
        const { name, email, age } = req.body;

        if (!name || !email || age == null) {
            return res.status(400).json({
                message: "Name, email and age are required"
            });
        }

        const user = await User.createUser({
            name,
            email,
            age
        });

        res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// UPDATE user
exports.updateUser = async (req, res) => {
    try {
        const { name, email, age } = req.body;

        if (!name || !email || age == null) {
            return res.status(400).json({
                message: "Name, email and age are required"
            });
        }

        const result = await User.updateUser(
            req.params.id,
            { name, email, age }
        );

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User updated successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// DELETE user
exports.deleteUser = async (req, res) => {
    try {
        const result = await User.deleteUser(req.params.id);

        if (result.affectedRows === 0) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        res.json({
            message: "User deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
```

## 7. Routes – routes/userRoutes.js

Routes define the API endpoints.

javascript

```javascript
const express = require("express");

const router = express.Router();

const userController = require("../controllers/userController");

// GET
router.get("/", userController.getUsers);

// GET by ID
router.get("/:id", userController.getUser);

// POST
router.post("/", userController.createUser);

// PUT
router.put("/:id", userController.updateUser);

// DELETE
router.delete("/:id", userController.deleteUser);

module.exports = router;
```

## 8. Main file – app.js

This is the entry point of our application.

javascript

```javascript
const express = require("express");
require("dotenv").config();

const app = express();

const userRoutes = require("./routes/userRoutes");

// Middleware
app.use(express.json());

// Routes
app.use("/api/users", userRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Express MVC with MySQL is running");
});

// Server
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

## 9. Configure package.json

Add these scripts:

json

```json
"scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
}
```

## 10. Run the application

First, make sure MySQL is running.

Then execute:

bash

```bash
npm run dev
```

Server readytext

```text
Server running on port 3000
```

## 11. Test CRUD operations using Postman

Base URL:

text

```text
http://localhost:3000/api/users
```

| Method | API | Operation |
| --- | --- | --- |
| GET | `/api/users` | Get all users |
| GET | `/api/users/1` | Get user by ID |
| POST | `/api/users` | Insert user |
| PUT | `/api/users/1` | Update user |
| DELETE | `/api/users/1` | Delete user |

POST – Create user

URL: `http://localhost:3000/api/users`

Body → raw → JSON:

json

```json
{
    "name": "Vijay",
    "email": "vijay@gmail.com",
    "age": 23
}
```

PUT – Update user

URL: `http://localhost:3000/api/users/1`

json

```json
{
    "name": "Rahul Sharma",
    "email": "rahulsharma@gmail.com",
    "age": 24
}
```

GET – Get all users

Response:

json

```json
[
    {
        "id": 1,
        "name": "Rahul",
        "email": "rahul@gmail.com",
        "age": 22
    },
    {
        "id": 2,
        "name": "Amit",
        "email": "amit@gmail.com",
        "age": 25
    }
]
```

## 12. Understand the complete MVC architecture

This is how a request travels through your Express application:

Client / Postman

HTTP Request

Routes

userRoutes.js

Controller

userController.js

Model

userModel.js

MySQL Database

mysql2 driver → users table

## 13. Important difference: JSON Server vs MySQL

| Feature | JSON Server | MySQL |
| --- | --- | --- |
| Data storage | JSON file | Database |
| Connection | Axios (HTTP) | mysql2 |
| Query language | REST API | SQL |
| Database setup | Simple | Requires installation/setup |
| Production use | Mock/testing | Real applications |

Remember these four things:

1. Route receives the API request.
2. Controller handles the request logic.
3. Model executes SQL queries.
4. MySQL stores and returns the data.

## 14\. What should you learn next?

After completing this CRUD project, the next step is to make it closer to a real-world backend.

Choose your next Express MVC topic:

authentication JWT Authentication and Login/Register

Express Validation and Middleware

MySQL JOIN queries with MVC

Pagination, Search and Filtering

Complete MVC project with all features

 Continue learning