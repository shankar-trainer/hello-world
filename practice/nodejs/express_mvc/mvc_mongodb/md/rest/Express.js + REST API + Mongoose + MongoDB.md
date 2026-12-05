# Express.js + REST API + Mongoose + MongoDB

Let's understand how these four technologies work together in a Node.js backend project.

## 1. What is Express.js?

Express.js is a Node.js framework used to create web servers and APIs.

Example:

javascript

```javascript
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Welcome to Express");
});

app.listen(5000, () => {
    console.log("Server started");
});
```

Here:

- `express()` creates an application.
- `app.get()` handles GET requests.
- `req` contains request information.
- `res` sends a response.
- `app.listen()` starts the server.

## 2. What is REST API?

REST API is a way for frontend and backend applications to communicate using HTTP methods.

| Method | Purpose | Example |
| --- | --- | --- |
| GET | Read data | Get students |
| POST | Create data | Add student |
| PUT | Update data | Update student |
| PATCH | Partially update | Update student name |
| DELETE | Delete data | Remove student |

Example API:

javascript

```javascript
app.get("/students", (req, res) => {
    res.json({ message: "All students" });
});
```

## 3. What is MongoDB?

MongoDB is a NoSQL database that stores data in document format.

Example document:

json

```json
{
    "_id": "101",
    "name": "Rahul",
    "age": 22,
    "course": "MCA"
}
```

MongoDB stores documents inside collections.

- Database → studentDB
- Collection → students
- Document → individual student record

## 4. What is Mongoose?

Mongoose is an ODM (Object Data Modeling) library used to connect Node.js applications with MongoDB.

It provides:

- Schema definition
- Data validation
- Database queries
- CRUD operations
- Model creation

Example:

javascript

```javascript
const mongoose = require("mongoose");

mongoose.connect("mongodb://127.0.0.1:27017/studentDB");

const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

const Student = mongoose.model("Student", studentSchema);
```

Here:

- Schema defines the structure.
- Model provides methods to interact with MongoDB.

## 5. How everything works together

Frontend

React / HTML / Postman

REST API

GET / POST / PUT / DELETE

Express.js

Handles HTTP requests and routes

Controller

Business logic

Mongoose

Schema, models and queries

MongoDB

Stores application data

## 6. Simple CRUD example

Install packages:

bash

```bash
npm init -y
npm install express mongoose
```

Create `server.js`:

javascript

```javascript
const express = require("express");
const mongoose = require("mongoose");

const app = express();

app.use(express.json());

// MongoDB connection
mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => console.log("MongoDB Connected"))
.catch(err => console.log(err));

// Schema
const studentSchema = new mongoose.Schema({
    name: String,
    age: Number,
    course: String
});

// Model
const Student = mongoose.model("Student", studentSchema);

// CREATE
app.post("/students", async (req, res) => {
    const student = await Student.create(req.body);
    res.json(student);
});

// READ
app.get("/students", async (req, res) => {
    const students = await Student.find();
    res.json(students);
});

// UPDATE
app.put("/students/:id", async (req, res) => {
    const student = await Student.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true }
    );
    res.json(student);
});

// DELETE
app.delete("/students/:id", async (req, res) => {
    await Student.findByIdAndDelete(req.params.id);
    res.json({ message: "Student deleted" });
});

app.listen(5000, () => {
    console.log("Server running on port 5000");
});
```

Run:

bash

```bash
node server.js
```

## 7. Difference between all four

| Technology | Main purpose |
| --- | --- |
| Express.js | Creates backend server |
| REST API | Defines communication rules |
| MongoDB | Stores data |
| Mongoose | Connects Node.js with MongoDB using schemas and models |

Remember this for exams:

- Express = Framework
- REST = API architectural style
- MongoDB = Database
- Mongoose = ODM library

## 8. Check your understanding

1. Which technology is used to create a backend server?

MongoDB

Express.js

Mongoose

2. Which technology stores data?

REST

Express.js

MongoDB

3. What is Mongoose?

ODM library

Frontend framework

Programming language

4. Which HTTP method is used to read data?

POST

GET

DELETE

 Submit answers