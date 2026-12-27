React CRUD Operations using Axios and JSON Server

You can perform CRUD (Create, Read, Update, Delete) operations in React using Axios and JSON Server.

Let's build a simple React CRUD application step by step.

1. Create React project

bash

npm create vite@latest react-crud
cd react-crud
npm install
npm install axios
npm run dev

2. Install JSON Server

bash

npm install -g json-server

3. Create db.json

In the root folder, create a file named db.json.

json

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

Start JSON Server:

bash

npx json-server db.json --port 3000

Your API endpoint:

text

http://localhost:3000/users

4. Create Axios API file

Create src/api.js.

javascript

import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:3000"
});

// READ
export const getUsers = () => API.get("/users");

// CREATE
export const addUser = (user) => API.post("/users", user);

// UPDATE
export const updateUser = (id, user) =>
  API.put(`/users/${id}`, user);

// DELETE
export const deleteUser = (id) =>
  API.delete(`/users/${id}`);

5. Create React CRUD component

Create src/App.jsx.

jsx

import React, { useEffect, useState } from "react";
import {
  getUsers,
  addUser,
  updateUser,
  deleteUser
} from "./api";

function App() {
  const [users, setUsers] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: ""
  });

  const [editId, setEditId] = useState(null);

  // READ - Get all users
  const fetchUsers = async () => {
    try {
      const res = await getUsers();
      setUsers(res.data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchUsers();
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

    try {
      if (editId) {
        await updateUser(editId, form);
        alert("User Updated Successfully");
      } else {
        await addUser(form);
        alert("User Added Successfully");
      }

      setForm({ name: "", email: "" });
      setEditId(null);
      fetchUsers();

    } catch (error) {
      console.log(error);
    }
  };

  // EDIT
  const handleEdit = (user) => {
    setForm({
      name: user.name,
      email: user.email
    });

    setEditId(user.id);
  };

  // DELETE
  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete?")) {
      await deleteUser(id);
      fetchUsers();
    }
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>React CRUD with Axios</h1>

      {/* FORM */}
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Enter Name"
          value={form.name}
          onChange={handleChange}
          required
        />

        <input
          type="email"
          name="email"
          placeholder="Enter Email"
          value={form.email}
          onChange={handleChange}
          required
        />

        <button type="submit">
          {editId ? "Update User" : "Add User"}
        </button>
      </form>

      <hr />

      {/* DISPLAY USERS */}
      <h2>User List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button onClick={() => handleEdit(user)}>
                  Edit
                </button>

                <button onClick={() => handleDelete(user.id)}>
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

6. Understand all CRUD operations

Operation | Axios method | HTTP method | Purpose
Create | axios.post() | POST | Add new user
Read | axios.get() | GET | Fetch users
Update | axios.put() | PUT | Update user
Delete | axios.delete() | DELETE | Delete user

7. How CRUD works

React Frontend

User Form and User List

Axios HTTP Requests

JSON Server

http://localhost:3000/users

db.json

Stores user data

8. Important Axios examples

GET request:

javascript

const res = await axios.get(
  "http://localhost:3000/users"
);
console.log(res.data);

POST request:

javascript

await axios.post("http://localhost:3000/users", {
  name: "John",
  email: "john@gmail.com"
});

PUT request:

javascript

await axios.put("http://localhost:3000/users/1", {
  name: "John Updated",
  email: "updated@gmail.com"
});

DELETE request:

javascript

await axios.delete(
  "http://localhost:3000/users/1"
);

9. Project folder structure

text

react-crud/
│
├── db.json
├── package.json
│
└── src/
    ├── api.js
    ├── App.jsx
    ├── main.jsx
    └── index.css

Important: Run React and JSON Server in two separate terminals.

- Terminal 1: npm run dev
- Terminal 2: npx json-server db.json --port 3000

You now have a working basic React CRUD application using Axios and JSON Server.
