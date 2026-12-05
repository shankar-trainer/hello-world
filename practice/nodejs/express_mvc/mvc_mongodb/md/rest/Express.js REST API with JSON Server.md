# Express.js REST API with JSON Server

Let's understand how to create a REST API using JSON Server and Express.js.

First, understand the difference:

- Express.js: Backend framework used to create APIs.
- JSON Server: Creates a REST API automatically from a JSON file.
- JSON file: Stores data like a database.

There are two ways to use them.

## 1. Create REST API using JSON Server

### Step 1: Create project

bash

```bash
mkdir json-api
cd json-api
npm init -y
npm install json-server
```

### Step 2: Create db.json

Create a file named `db.json`.

json

```json
{
  "students": [
    {
      "id": "1",
      "name": "Rahul",
      "age": 22,
      "course": "MCA"
    },
    {
      "id": "2",
      "name": "Amit",
      "age": 23,
      "course": "BCA"
    },
    {
      "id": "3",
      "name": "Priya",
      "age": 21,
      "course": "BTech"
    }
  ]
}
```

### Step 3: Start JSON Server

For JSON Server v1:

bash

```bash
npx json-server db.json --port 3000
```

API runningtext

```text
http://localhost:3000
```

### Step 4: Test REST API

JSON Server automatically creates CRUD endpoints.

| Method | URL | Operation |
| --- | --- | --- |
| GET | `/students` | Get all students |
| GET | `/students/1` | Get student by ID |
| POST | `/students` | Add student |
| PUT | `/students/1` | Update student |
| PATCH | `/students/1` | Partially update |
| DELETE | `/students/1` | Delete student |

POST request

URL: `http://localhost:3000/students`

Body → raw → JSON:

json

```json
{
  "name": "Sahil",
  "age": 24,
  "course": "MCA"
}
```

JSON Server automatically saves the new student in `db.json`.

PUT request

URL: `http://localhost:3000/students/1`

json

```json
{
  "name": "Rahul Sharma",
  "age": 23,
  "course": "MCA"
}
```

DELETE request

http

```http
DELETE http://localhost:3000/students/1
```

## 2. Express.js + JSON file (without JSON Server)

If you want to write your own REST API using Express and store data in a JSON file, you can do this.

Install:

bash

```bash
npm install express
```

Create `db.json`:

json

```json
{
  "students": [
    {
      "id": 1,
      "name": "Rahul",
      "age": 22
    },
    {
      "id": 2,
      "name": "Amit",
      "age": 23
    }
  ]
}
```

Create `server.js`:

javascript

```javascript

const express = require("express");
const fs = require("fs");

const app = express();

app.use(express.json());

// GET all students
app.get("/students", (req, res) => {
    const data = JSON.parse(
        fs.readFileSync("db.json", "utf8")
    );

    res.json(data.students);
});

// POST new student
app.post("/students", (req, res) => {
    const data = JSON.parse(
        fs.readFileSync("db.json", "utf8")
    );

    const newStudent = {
        id: Date.now(),
        ...req.body
    };

    data.students.push(newStudent);

    fs.writeFileSync(
        "db.json",
        JSON.stringify(data, null, 2)
    );

    res.status(201).json(newStudent);
});

// GET student by ID
app.get("/students/:id", (req, res) => {
    const data = JSON.parse(
        fs.readFileSync("db.json", "utf8")
    );

    const student = data.students.find(
        s => s.id === Number(req.params.id)
    );

    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }

    res.json(student);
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

Test:

`http://localhost:5000/students`

Note: This second example demonstrates GET, GET by ID, and POST. PUT and DELETE can be added similarly. For production applications, use proper file locking or a database rather than synchronous JSON file writes.

## 3. Difference between Express and JSON Server

| Feature | Express.js | JSON Server |
| --- | --- | --- |
| Type | Backend framework | Mock REST API server |
| API creation | Manual coding | Automatic |
| Data storage | Flexible | JSON file |
| CRUD | Write routes | Automatically generated |
| Custom logic | Full control | Limited customization |
| MongoDB | Can integrate | Not required |

## 4. Understand the architecture

Frontend / Postman
         |
         V
    REST API
                |
                V
Express.js              JSON Server
Manual API routes       Automatic API routes
                |
                V
    JSON File (db.json)


My recommendation: Start with JSON Server to understand GET, POST, PUT, PATCH and DELETE. Then learn Express.js to build custom REST APIs, and finally connect MongoDB using Mongoose.