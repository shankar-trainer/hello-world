# Express.js MVC REST API with MongoDB – Complete Example

Let's build a simple Student Management REST API using:

- Node.js – JavaScript runtime
- Express.js – Backend framework
- MongoDB – Database
- Mongoose – MongoDB object modeling
- MVC Architecture – Model, View, Controller

## 1. Understand MVC architecture

MVC stands for Model, View, Controller.

Client / Postman

Sends HTTP requests (GET, POST, PUT, DELETE)

Routes

Defines API endpoints

Controller

Handles request and business logic

Model (Mongoose)

Defines schema and communicates with MongoDB

MongoDB Database

Stores student records

What each part does:

| Component | Responsibility |
| --- | --- |
| Model | Database structure |
| View | Response shown to client (usually JSON in REST APIs) |
| Controller | Handles application logic |
| Routes | Maps URLs to controllers |

## 2. Create project

Open terminal:

bash

```bash
mkdir student-api
cd student-api

npm init -y

npm install express mongoose dotenv
npm install --save-dev nodemon
```

## 3. Project folder structure

text

```text
student-api/
│
├── config/
│   └── db.js
│
├── models/
│   └── Student.js
│
├── controllers/
│   └── studentController.js
│
├── routes/
│   └── studentRoutes.js
│
├── .env
├── server.js
└── package.json
```

## 4. Database connection – config/db.js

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

## 5. Model – models/Student.js

The Model defines the structure of student data.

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
    },

    course: {
        type: String
    }
});

module.exports = mongoose.model("Student", studentSchema);
```

Example MongoDB document:

json

```json
{
    "_id": "675abc123",
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "age": 22,
    "course": "MCA"
}
```

## 6. Controller – controllers/studentController.js

The Controller handles CRUD operations.

A. Create student (POST)

javascript

```javascript
const Student = require("../models/Student");

exports.createStudent = async (req, res) => {
    try {
        const student = await Student.create(req.body);

        res.status(201).json({
            message: "Student created",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
```

B. Get all students (GET)

javascript

```javascript
exports.getStudents = async (req, res) => {
    try {
        const students = await Student.find();

        res.status(200).json(students);

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};
```

C. Get student by ID (GET)

javascript

```javascript
exports.getStudentById = async (req, res) => {
    try {
        const student = await Student.findById(req.params.id);

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json(student);

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
```

D. Update student (PUT)

javascript

```javascript
exports.updateStudent = async (req, res) => {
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

        res.status(200).json({
            message: "Student updated",
            data: student
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
```

E. Delete student (DELETE)

javascript

```javascript
exports.deleteStudent = async (req, res) => {
    try {
        const student = await Student.findByIdAndDelete(
            req.params.id
        );

        if (!student) {
            return res.status(404).json({
                message: "Student not found"
            });
        }

        res.status(200).json({
            message: "Student deleted successfully"
        });

    } catch (error) {
        res.status(400).json({
            message: error.message
        });
    }
};
```

## 7\. Routes – routes/studentRoutes.js

Routes connect API URLs to controller functions.

javascript

```javascript
const express = require("express");

const router = express.Router();

const {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require("../controllers/studentController");

// POST
router.post("/", createStudent);

// GET all
router.get("/", getStudents);

// GET by ID
router.get("/:id", getStudentById);

// PUT
router.put("/:id", updateStudent);

// DELETE
router.delete("/:id", deleteStudent);

module.exports = router;
```

## 8\. Main server – server.js

javascript

```javascript
const express = require("express");
const dotenv = require("dotenv");

const connectDB = require("./config/db");

dotenv.config();

const app = express();

// Middleware
app.use(express.json());

// Database connection
connectDB();

// Routes
app.use("/api/students", require("./routes/studentRoutes"));

// Server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
```

## 9\. Environment variables – .env

env

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/studentDB
```

## 10\. Run the project

Add this script in `package.json`:

json

```json
"scripts": {
    "start": "node server.js",
    "dev": "nodemon server.js"
}
```

Run:

bash

```bash
npm run dev
```

Expected output:

text

```text
MongoDB Connected
Server running on port 5000
```

## 11\. Test REST API using Postman

Your base URL:

text

```text
http://localhost:5000/api/students
```

| HTTP Method | API URL | Operation |
| --- | --- | --- |
| POST | `/api/students` | Create student |
| GET | `/api/students` | Get all students |
| GET | `/api/students/:id` | Get one student |
| PUT | `/api/students/:id` | Update student |
| DELETE | `/api/students/:id` | Delete student |

Example POST request

POST `http://localhost:5000/api/students`

Body → raw → JSON:

json

```json
{
    "name": "Rahul",
    "email": "rahul@gmail.com",
    "age": 22,
    "course": "MCA"
}
```

Example response:

json

```json
{
    "message": "Student created",
    "data": {
        "_id": "675abc123",
        "name": "Rahul",
        "email": "rahul@gmail.com",
        "age": 22,
        "course": "MCA"
    }
}
```

## 12\. How the complete request works

Suppose you send:

http

```http
POST /api/students
```

With student JSON data.

The flow is:

1. Client: Sends student data.
2. Route: Matches `/api/students`.
3. Controller: Executes `createStudent()`.
4. Model: Executes `Student.create(req.body)`.
5. MongoDB: Saves student data.
6. Controller: Sends JSON response to client.

## 13\. Important exam interview questions

Q1. What is MVC?

MVC is an architectural pattern that separates an application into Model, View, and Controller.

Q2. What is REST API?

REST API is an architectural style that allows clients and servers to communicate using HTTP methods like GET, POST, PUT, and DELETE.

Q3. What is Mongoose?

Mongoose is an ODM (Object Data Modeling) library that helps Node.js applications interact with MongoDB.

Q4. Difference between PUT and POST?

- POST creates a new resource.
- PUT updates an existing resource.

Q5. What is middleware?

Middleware is a function that executes between receiving an HTTP request and sending the response.

Example:

javascript

```javascript
app.use(express.json());
```

This middleware parses incoming JSON request bodies.

Q6. Why do we use `req.params` and `req.body`?

- `req.params` gets values from URL parameters.
- `req.body` gets data sent in the request body.

Exam revisionRemember this simple formula:

MVC + REST + MongoDB

- Model = Database structure
- View = Client response (JSON)
- Controller = Business logic
- Routes = API endpoints
- REST = HTTP methods
- MongoDB = Data storage

Next, I can explain the same project with a real-world example of an Employee Management System, including the complete request-response flow and diagrams.