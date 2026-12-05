# Express.js REST API using Static Data (Without MongoDB)

Let's create a simple REST API using Express.js and static data (no database, no Mongoose).

Static data means data is stored directly in a JavaScript array instead of MongoDB.

## 1. Project setup

bash

```bash
mkdir express-static-api
cd express-static-api

npm init -y
npm install express
```

Create a file named `server.js`.

## 2. Complete Express REST API example

javascript

```javascript

const express = require("express");

const app = express();

// Middleware to read JSON data
app.use(express.json());

// Static data
let students = [
    { id: 1, name: "Rahul", age: 22, course: "MCA" },
    { id: 2, name: "Amit", age: 23, course: "BCA" },
    { id: 3, name: "Priya", age: 21, course: "BTech" }
];

// 1. GET - Get all students
app.get("/students", (req, res) => {
    res.status(200).json(students);
});

// 2. GET - Get student by ID
app.get("/students/:id", (req, res) => {
    const student = students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
});

// 3. POST - Add new student
app.post("/students", (req, res) => {
    const newStudent = {
        id: students.length
            ? Math.max(...students.map(s => s.id)) + 1
            : 1,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };

    students.push(newStudent);

    res.status(201).json({
        message: "Student added successfully",
        data: newStudent
    });
});

// 4. PUT - Update student
app.put("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const index = students.findIndex(s => s.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students[index] = {
        id,
        name: req.body.name,
        age: req.body.age,
        course: req.body.course
    };

    res.json({
        message: "Student updated",
        data: students[index]
    });
});

// 5. DELETE - Delete student
app.delete("/students/:id", (req, res) => {
    const id = Number(req.params.id);

    const student = students.find(s => s.id === id);

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    students = students.filter(s => s.id !== id);

    res.json({
        message: "Student deleted successfully"
    });
});

// Start server
app.listen(5000, () => {
    console.log("Server running on port 5000");
});
```

## 3. Run the project

bash

```bash
node server.js
```

Output:

text

```text
Server running on port 5000
```

## 4. Test API using Postman

Base URL:

`http://localhost:5000/students`

| Method | URL | Purpose |
| --- | --- | --- |
| GET | `/students` | Get all students |
| GET | `/students/1` | Get student by ID |
| POST | `/students` | Add student |
| PUT | `/students/1` | Update student |
| DELETE | `/students/1` | Delete student |

### POST request example

POST `/students`

Body → raw → JSON:

json

```json
{
    "name": "Sahil",
    "age": 24,
    "course": "MCA"
}
```

Response:

json

```json
{
    "message": "Student added successfully",
    "data": {
        "id": 4,
        "name": "Sahil",
        "age": 24,
        "course": "MCA"
    }
}
```

### GET request example

GET `/students`

Response:

json

```json
[
    {
        "id": 1,
        "name": "Rahul",
        "age": 22,
        "course": "MCA"
    },
    {
        "id": 2,
        "name": "Amit",
        "age": 23,
        "course": "BCA"
    }
]
```

## 5. How does it work?

Postman / Frontend

Express.js REST API

JavaScript Array (Static Data)

students = \[{ id, name, age }\]

JSON Response

## 6. Static data vs MongoDB

| Static data | MongoDB |
| --- | --- |
| Data stored in array | Data stored in database |
| No database required | Database required |
| Easy for practice | Used in real projects |
| Data lost on server restart | Data persists |
| No Mongoose required | Mongoose optional |

Important: This example stores data in memory. If you restart the server, all added, updated, and deleted changes will be lost.

Next step: Learn how to convert this same Express REST API into an MVC project using separate `routes`, `controllers`, and `models` files while still using static data.