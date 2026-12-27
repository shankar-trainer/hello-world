React CRUD Operations using Fetch API and JSON Server

You can perform CRUD (Create, Read, Update, Delete) operations in React using the JavaScript fetch() API and json-server as a fake REST API.

Let's build a simple Student Management CRUD application.

1. Create React project

bash

npm create vite@latest react-crud
cd react-crud
npm install
npm install json-server

2. Create db.json

Create a db.json file in the root folder.

json

{
  "students": [
    {
      "id": "1",
      "name": "Rahul",
      "email": "rahul@gmail.com",
      "course": "React"
    },
    {
      "id": "2",
      "name": "Amit",
      "email": "amit@gmail.com",
      "course": "Java"
    }
  ]
}

3. Start JSON Server

Run this command:

bash

npx json-server --watch db.json --port 3000

For newer JSON Server versions, use:

bash

npx json-server db.json --port 3000

Your API endpoint:

text

http://localhost:3000/students

4. CRUD operations using Fetch API

There are four main operations:

Operation | HTTP Method | Fetch purpose
|---|---|---|
Create | POST | Add student
Read | GET | Display students
Update | PUT | Update student
Delete | DELETE | Remove student

5. Complete React CRUD application

Open src/App.jsx and write the following code.

jsx


import { useEffect, useState } from "react";

function App() {
  const API = "http://localhost:3000/students";

  const [students, setStudents] = useState([]);
  const [form, setForm] = useState({
    name: "",
    email: "",
    course: ""
  });

  const [editId, setEditId] = useState(null);

  // READ - GET
  const getStudents = async () => {
    const response = await fetch(API);
    const data = await response.json();
    setStudents(data);
  };

  useEffect(() => {
    getStudents();
  }, []);

  // Handle input
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // CREATE and UPDATE
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      // UPDATE - PUT
      await fetch(`${API}/${editId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      alert("Student Updated Successfully");
      setEditId(null);

    } else {
      // CREATE - POST
      await fetch(API, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(form)
      });

      alert("Student Added Successfully");
    }

    setForm({
      name: "",
      email: "",
      course: ""
    });

    getStudents();
  };

  // DELETE
  const deleteStudent = async (id) => {
    if (window.confirm("Are you sure?")) {
      await fetch(`${API}/${id}`, {
        method: "DELETE"
      });

      alert("Student Deleted Successfully");
      getStudents();
    }
  };

  // EDIT
  const editStudent = (student) => {
    setForm({
      name: student.name,
      email: student.email,
      course: student.course
    });

    setEditId(student.id);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>React CRUD with JSON Server</h1>

      <h2>{editId ? "Update Student" : "Add Student"}</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <br /><br />

        <input
          type="text"
          name="course"
          placeholder="Enter Course"
          value={form.course}
          onChange={handleChange}
          required
        />

        <br /><br />

        <button type="submit">
          {editId ? "Update Student" : "Add Student"}
        </button>

        {editId && (
          <button
            type="button"
            onClick={() => {
              setEditId(null);
              setForm({
                name: "",
                email: "",
                course: ""
              });
            }}
          >
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h2>Student List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Course</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>
              <td>{student.name}</td>
              <td>{student.email}</td>
              <td>{student.course}</td>

              <td>
                <button
                  onClick={() => editStudent(student)}
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteStudent(student.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;


6. Run the React application

Open another terminal:

bash

npm run dev

Now you have two servers running:

- React: http://localhost:5173
- JSON Server: http://localhost:3000/students

7. Understand Fetch API CRUD methods

A. GET – Fetch data

javascript

const response = await fetch(API);
const data = await response.json();
setStudents(data);

B. POST – Insert data

javascript

await fetch(API, {
  method: "POST",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(form)
});

C. PUT – Update data

javascript

await fetch(`${API}/${id}`, {
  method: "PUT",
  headers: {
    "Content-Type": "application/json"
  },
  body: JSON.stringify(form)
});

D. DELETE – Delete data

javascript

await fetch(`${API}/${id}`, {
  method: "DELETE"
});

8. CRUD workflow

React Application

Form, buttons and student table

Fetch API

GET · POST · PUT · DELETE

JSON Server

REST API – localhost:3000

db.json

Stores student records

