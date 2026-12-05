# Express.js MVC Tutorial (Beginner to Advanced)

MVC stands for Model – View – Controller. It is a software architecture pattern used to organize an Express.js application into separate, manageable parts.

In this tutorial, we'll build a simple Student Management API using Node.js, Express.js, and MongoDB with MVC architecture.

## 1. What is MVC architecture?

MVC divides an application into three main components:

Model

Handles database operations and data structure

Controller

Handles application logic and requests

View

Displays the response or user interface

### Responsibilities

| Component | Responsibility |
| --- | --- |
| Model | Database and data |
| View | User interface |
| Controller | Business logic |
| Routes | Connect URLs to controllers |

Example: When a user requests `/students`:

1. Route receives the request.
2. Controller handles the request.
3. Model fetches students from MongoDB.
4. Controller sends the result to the View (or returns JSON for an API).

## 2. Create an Express project

Open your terminal:

bash

```bash
mkdir express-mvc
cd express-mvc
npm init -y
```

Install dependencies:

bash

```bash
npm install express mongoose dotenv
npm install --save-dev nodemon
```

## 3. Create the MVC folder structure

Create the following folders and files:

text

```text
express-mvc/
│
├── config/
│   └── db.js
│
├── models/
│   └── studentModel.js
│
├── controllers/
│   └── studentController.js
│
├── routes/
│   └── studentRoutes.js
│
├── views/
│   └── students.ejs
│
├── .env
├── server.js
└── package.json
```

## 4. Create the Model

Install Mongoose to connect MongoDB with Node.js.

models/studentModel.js

javascript

```javascript
const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    email: {
        type: String,
        required: true,
        unique: true
    },
    age: {
        type: Number
    }
});

const Student = mongoose.model("Student", studentSchema);

module.exports = Student;
```

Explanation:

- `mongoose.Schema()` defines the structure of student data.
- `mongoose.model()` creates a model.
- `Student` is used to perform CRUD operations.

## 5. Create the Database Connection

config/db.js

javascript

```javascript
const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");
    } catch (error) {
        console.log(error.message);
        process.exit(1);
    }
};

module.exports = connectDB;
```

.env

env

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
```

## 6. Create the Controller

The controller contains the application logic.

controllers/studentController.js

javascript

```javascript
const Student = require("../models/studentModel");

// Get all students
const getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json({
            success: true,
            data: students
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Get single student
const getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json(student);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// Create student
const createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student created successfully",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Update student
const updateStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true, runValidators: true }
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student updated",
            data: student
        });
    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};

// Delete student
const deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.json({
            message: "Student deleted successfully"
        });
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
};
```

Important: Notice that the controller imports the Model.

javascript

```javascript
const Student = require("../models/studentModel");
```

This allows the controller to communicate with MongoDB through Mongoose.

## 7. Create Routes

Routes define the API endpoints and connect them to controller functions.

routes/studentRoutes.js

javascript

```javascript
const express = require("express");

const router = express.Router();

const {
    getStudents,
    getStudentById,
    createStudent,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// GET all students
router.get("/", getStudents);

// GET single student
router.get("/:id", getStudentById);

// POST create student
router.post("/", createStudent);

// PUT update student
router.put("/:id", updateStudent);

// DELETE student
router.delete("/:id", deleteStudent);

module.exports = router;
```

## 8. Create the Main Server File

server.js

javascript

```javascript
const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");
const studentRoutes = require("./routes/studentRoutes");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/students", studentRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Express MVC Application");
});

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

## 9. Run the Application

Add this script to `package.json`:

json

```json
"scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
}
```

Start your project:

bash

```bash
npm run dev
```

Your application runs at:

`http://localhost:5000`

## 10. Test CRUD APIs

You can test these endpoints using Postman.

| Method | API endpoint | Purpose |
| --- | --- | --- |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| POST | `/api/students` | Create student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

### Example: Create Student

POST `http://localhost:5000/api/students`

Request body (JSON):

json

```json
{
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "age": 22
}
```

Expected response:

json

```json
{
    "message": "Student created successfully",
    "data": {
        "_id": "675abc123",
        "name": "Rahul",
        "email": "rahul@gmail.com",
        "age": 22
    }
}
```

## 11. Understand the Complete MVC Flow

This is the most important part of MVC.

Client / Postman

Sends HTTP request

Routes

studentRoutes.js

Controller

studentController.js

Model

studentModel.js

MongoDB Database

Controller sends JSON response to Client

For a traditional server-rendered website, the View is an EJS, Pug, or other template file rendered using `res.render()`. In our REST API example, JSON responses serve as the client-facing representation instead.

Express.js

+1

## 12. What should you learn next?

I recommend learning Express MVC in this order:

1. Express.js basics
2. Routing and middleware
3. MVC folder structure
4. MongoDB and Mongoose
5. CRUD operations
6. Error handling
7. Authentication with JWT
8. Password hashing with bcrypt
9. MVC project with user login and registration
10. Complete real-world project

## 13. Practice Questions

MVC Knowledge Test

0/4 answered

1. Which component communicates with the database?

View

Model

Routes

Middleware

2. Where do we write business logic?

Controller

View

Config

Package.json

3. What is express.Router() used for?

Database connection

Creating modular routes

Password encryption

Starting the server

4. Which method creates a new student?

GET

DELETE

POST

PUT

 Submit answers

Official learning resources:

- [Express.js application structure FAQ](<https://expressjs.com/en/starter/faq/?utm_source=chatgpt.com>)
- [Express.js routing guide](<https://expressjs.com/guide/routing/?utm_source=chatgpt.com>)
- [MDN Express routes and controllers tutorial](<https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Server-side/Express_Nodejs/routes?utm_source=chatgpt.com>)

Next step: I can teach you a complete Express MVC project with User Registration, Login, JWT Authentication, MongoDB, and CRUD operations, explaining every file and every line of code.


----------------------------------------------
dotenv is a Node.js package used in Express.js applications to manage environment variables.

It allows you to store sensitive or configurable information in a `.env` file and access it in your application using `process.env`.

### 1. Why do we use dotenv?

In an Express.js application, you may need to store:

- Database connection URLs
- Server port numbers
- API keys
- JWT secret keys
- Email credentials

Instead of writing these values directly in your code, you store them in a `.env` file.

### 2. How to install dotenv

Run this command in your project terminal:

bash

```bash
npm install dotenv
```

### 3. Create a `.env` file

In your project's root directory, create a file named `.env`.

env

```env
PORT=5000
DB_URL=mongodb://localhost:27017/mydb
JWT_SECRET=mysecretkey
```

### 4. Use dotenv in Express.js

In your `server.js` or `app.js` file:

javascript

```javascript
const express = require('express');
require('dotenv').config();

const app = express();

// Access environment variables
const PORT = process.env.PORT;

app.get('/', (req, res) => {
    res.send('Hello Express!');
});

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

### 5. How does it work?

.env file

PORT=5000

JWT\_SECRET=mysecretkey

dotenv.config()

process.env

process.env.PORT

process.env.JWT\_SECRET

Express.js application

Uses these values in your application

### 6. Important things to remember

1. `dotenv.config()` loads variables from the `.env` file.
2. `process.env` is used to access those variables.
3. Add `.env` to `.gitignore` so you don't accidentally upload secrets to GitHub.
4. Never share your database passwords or secret API keys publicly.

In simple words: dotenv helps you keep sensitive and configurable information separate from your Express.js source code.

### Interview question

Q: What is the difference between dotenv and process.env?

- `dotenv` is a package that loads environment variables from a `.env` file.
- `process.env` is a built-in Node.js object used to access environment variables.

---------------------------

In Express.js, dotenv is a zero-dependency npm package that loads environment variables from a .env file into Node.js’s process.env object. It allows you to separate sensitive credentials and configuration settings from your application source code.

Why It Is Used

• Security: Keeps sensitive data—such as database passwords, API keys, and JWT secrets—out of your codebase and version control (Git).
• Environment Flexibility: Lets you easily switch configurations (like port numbers or database URLs) between local development, testing, and production without modifying code.
• Global Access: Developers on Reddit r/node agree that loading variables into process.env provides a universal standard accessible anywhere in your app without extra imports.

How to Set It Up

1. Install the package
bash
npm install dotenv
Use code with caution.
2. Create a .env file
In the root directory of your Express project, create a file named .env and add key-value pairs:
env
PORT=3000
DB_URI=mongodb://localhost:27017/myapp
API_KEY=your_secret_api_key
Use code with caution.
3. Load it in your Express app
As developers on Stack Overflow consistently recommend, initialize dotenv at the very top of your main entry file (e.g., server.js or app.js) before importing other modules:
• CommonJS (require):
javascript
require('dotenv').config();
const express = require('express');
const app = express();

const port = process.env.PORT || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));
Use code with caution.
• ES Modules (import):
javascript
import 'dotenv/config';
import express from 'express';
const app = express();
Use code with caution.

Best Practices & Modern Alternatives

• Ignore .env in Git: Always add .env to your .gitignore file so you never accidentally push secrets to GitHub or public repositories.
• Provide an Example File: Commit a .env.example file with dummy values (e.g., API_KEY=) so other developers know which variables are required to run the project.
• Native Node.js Support: If you are using Node.js v20.6.0 or newer, you can load .env files natively without installing dotenv by running your server with the --env-file flag:bash
node --env-file=.env server.js
Use code with caution.
Would you like to see how to:
• Set up multiple .env files for different environments (e.g., .env.development and .env.production)?
• Validate environment variables at startup using a library like Joi or Zod?
