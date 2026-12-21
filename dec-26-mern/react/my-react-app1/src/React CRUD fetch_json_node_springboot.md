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

9. Important interview questions

1. What is CRUD in React?
2. What is the difference between GET and POST?
3. What is the difference between PUT and PATCH?
4. Why do we use JSON.stringify()?
5. Why do we use response.json()?
6. What is the purpose of useEffect()?
7. What is JSON Server?
8. What is the difference between Fetch API and Axios?

Important: This example is for learning. JSON Server is a mock backend, not a production database or secure API.

I can also show you how to build this same CRUD application using React + Fetch API + Bootstrap with a professional UI and separate components.

---
Yes! JSON Server can be used with both React and Node.js, but their roles are different.

1. JSON Server with React

React is the frontend, and JSON Server acts as a fake backend REST API.

React (Frontend)

UI, Forms, Buttons, Tables

JSON Server (Mock Backend)

REST API: GET, POST, PUT, DELETE

db.json

JSON file for storing data

Example:

javascript

fetch("http://localhost:3000/students")
  .then(res => res.json())
  .then(data => console.log(data));

2. JSON Server with Node.js

JSON Server is itself a Node.js-based tool.

You can start it using Node.js commands:

bash

npx json-server db.json --port 3000

You can also use it alongside a separate Node.js/Express application, although JSON Server and Express would normally be separate servers.

3. Difference between React, Node.js and JSON Server

Technology | Responsibility
React | Frontend development
Node.js | Backend JavaScript runtime
Express.js | Create backend APIs
JSON Server | Quickly create mock REST APIs
db.json | Store mock data

4. Three possible architectures

Architecture 1: React + JSON Server

Best for learning CRUDReact → JSON Server → db.json

Architecture 2: React + Node.js + Express

Real backend developmentReact → Express API → Database

Architecture 3: React + Node.js + JSON Server React → Node.js/Express API

JSON Server can run separately as a mock API for testing.

My recommendation

If you are learning full-stack development, follow this sequence:

1. React + JSON Server (learn CRUD and Fetch API).
2. React + Node.js + Express (learn backend API development).
3. React + Node.js + Express + MongoDB (learn full-stack database integration).

Remember: JSON Server is not a replacement for Express.js. It is mainly useful for prototyping, frontend development and API testing.

---
Yes! JSON Server can be used with both Spring Boot and React, but their integration is different.

JSON Server is not restricted to Node.js applications. It provides REST APIs over HTTP, so any technology that can make HTTP requests can communicate with it.

1. JSON Server with React

React uses JSON Server as a mock backend.

React Frontend

Fetch API / Axios

JSON Server

http://localhost:3000 (http://localhost:3000?utm_source=chatgpt.com)

db.json

Example:

javascript

const response = await fetch(
  "http://localhost:3000/students"
);

const data = await response.json();
console.log(data);

2. JSON Server with Spring Boot

Yes, Spring Boot can also communicate with JSON Server using:

- RestTemplate
- WebClient
- Java HttpClient

Architecture:

Spring Boot Application

Java Backend

JSON Server

http://localhost:3000 (http://localhost:3000?utm_source=chatgpt.com)

db.json

Spring Boot example using RestTemplate

java

@RestController
@RequestMapping("/api/students")
public class StudentController {

    @Autowired
    private RestTemplate restTemplate;

    private String API =
        "http://localhost:3000/students";

    @GetMapping
    public Object getStudents() {

        return restTemplate.getForObject(
            API, Object.class
        );
    }

    @PostMapping
    public Object addStudent(
        @RequestBody Object student
    ) {

        return restTemplate.postForObject(
            API, student, Object.class
        );
    }

    @PutMapping("/{id}")
    public void updateStudent(
        @PathVariable String id,
        @RequestBody Object student
    ) {

        restTemplate.put(
            API + "/" + id, student
        );
    }

    @DeleteMapping("/{id}")
    public void deleteStudent(
        @PathVariable String id
    ) {

        restTemplate.delete(API + "/" + id);
    }
}

Configure RestTemplate:

java

@Configuration
public class AppConfig {

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

3. React + Spring Boot + JSON Server together

You can even use all three technologies in one project.

React Frontend

Port 5173

Spring Boot Backend

Port 8080

JSON Server

Port 3000

db.json

In this architecture:

1. React sends requests to Spring Boot.
2. Spring Boot receives the requests.
3. Spring Boot communicates with JSON Server.
4. JSON Server reads or updates db.json.
5. Spring Boot returns the response to React.

4. Which approach should you use?

Combination | Purpose
React + JSON Server | Frontend CRUD practice
Spring Boot + JSON Server | Backend API integration practice
React + Spring Boot + JSON Server | Full-stack integration practice
React + Spring Boot + MySQL | Real-world full-stack development

My recommendation: If you are learning Java full-stack development, first practise React CRUD with JSON Server, then build Spring Boot CRUD APIs, and finally connect React directly to Spring Boot with MySQL.

Remember, JSON Server is a mock API, not a replacement for a production database or Spring Boot backend.
---
Spring Boot CRUD with JSON Server

You can create a complete CRUD application using Spring Boot + JSON Server.

In this example:

- Spring Boot handles backend REST APIs.
- JSON Server acts as a mock database/API.
- Spring Boot communicates with JSON Server using RestTemplate.
- We perform GET, POST, PUT and DELETE operations.

1. Project architecture

Spring Boot Application

Port: 8080Controller → Service → RestTemplate

JSON Server

Port: 3000REST API

db.json

2. Create JSON Server

Install JSON Server:

bash

npm install -g json-server

Create db.json:

json

{
  "students": [
    {
      "id": "1",
      "name": "Rahul",
      "email": "rahul@gmail.com",
      "course": "Java"
    },
    {
      "id": "2",
      "name": "Amit",
      "email": "amit@gmail.com",
      "course": "Spring Boot"
    }
  ]
}

Start JSON Server:

bash

npx json-server db.json --port 3000

API URL:

text

http://localhost:3000/students

3. Create Spring Boot project

Create a Spring Boot project using Spring Initializr.

Dependencies:

- Spring Web
- Lombok (optional)

Suggested project structure:

text

springboot-jsonserver
│
└── src/main/java/com/example/demo
    │
    ├── config
    │   └── AppConfig.java
    │
    ├── controller
    │   └── StudentController.java
    │
    ├── service
    │   └── StudentService.java
    │
    ├── model
    │   └── Student.java
    │
    └── DemoApplication.java

4. Create Student Model

Student.java

java


package com.example.demo.model;

public class Student {

    private String id;
    private String name;
    private String email;
    private String course;

    public Student() {
    }

    public Student(String id, String name,
                   String email, String course) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.course = course;
    }

    public String getId() {
        return id;
    }

    public void setId(String id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getEmail() {
        return email;
    }

    public void setEmail(String email) {
        this.email = email;
    }

    public String getCourse() {
        return course;
    }

    public void setCourse(String course) {
        this.course = course;
    }
}


5. Configure RestTemplate

AppConfig.java

java

package com.example.demo.config;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.web.client.RestTemplate;

@Configuration
public class AppConfig {

    @Bean
    public RestTemplate restTemplate() {
        return new RestTemplate();
    }
}

RestTemplate allows Spring Boot to send HTTP requests to JSON Server.

6. Create Service Class

StudentService.java

This class contains all four CRUD operations.

java


package com.example.demo.service;

import com.example.demo.model.Student;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.Arrays;
import java.util.List;

@Service
public class StudentService {

    private final RestTemplate restTemplate;

    private final String API =
        "http://localhost:3000/students";

    public StudentService(RestTemplate restTemplate) {
        this.restTemplate = restTemplate;
    }

    // READ - GET
    public List<Student> getAllStudents() {

        Student[] students =
            restTemplate.getForObject(
                API, Student[].class
            );

        return students == null
            ? List.of()
            : Arrays.asList(students);
    }

    // CREATE - POST
    public Student addStudent(Student student) {

        return restTemplate.postForObject(
            API,
            student,
            Student.class
        );
    }

    // UPDATE - PUT
    public void updateStudent(
        String id, Student student
    ) {

        restTemplate.put(
            API + "/" + id,
            student
        );
    }

    // DELETE - DELETE
    public void deleteStudent(String id) {

        restTemplate.delete(API + "/" + id);
    }
}


7. Create Controller Class

StudentController.java

java


package com.example.demo.controller;

import com.example.demo.model.Student;
import com.example.demo.service.StudentService;

import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/students")
@CrossOrigin(origins = "http://localhost:5173")
public class StudentController {

    private final StudentService service;

    public StudentController(StudentService service) {
        this.service = service;
    }

    // GET ALL STUDENTS
    @GetMapping
    public List<Student> getAllStudents() {
        return service.getAllStudents();
    }

    // ADD STUDENT
    @PostMapping
    public Student addStudent(
        @RequestBody Student student
    ) {
        return service.addStudent(student);
    }

    // UPDATE STUDENT
    @PutMapping("/{id}")
    public String updateStudent(
        @PathVariable String id,
        @RequestBody Student student
    ) {
        service.updateStudent(id, student);
        return "Student updated successfully";
    }

    // DELETE STUDENT
    @DeleteMapping("/{id}")
    public String deleteStudent(
        @PathVariable String id
    ) {
        service.deleteStudent(id);
        return "Student deleted successfully";
    }
}


8. Test APIs using Postman

First, start both servers:

bash

# Terminal 1: JSON Server
npx json-server db.json --port 3000

# Terminal 2: Spring Boot
mvn spring-boot:run

Now test the Spring Boot APIs in Postman.

CRUD | Method | Spring Boot URL
Read | GET | /api/students
Create | POST | /api/students
Update | PUT | /api/students/1
Delete | DELETE | /api/students/1

POST request body:

json

{
  "id": "3",
  "name": "Vikas",
  "email": "vikas@gmail.com",
  "course": "React"
}

PUT request body:

json

{
  "id": "1",
  "name": "Rahul Sharma",
  "email": "rahul@gmail.com",
  "course": "Spring Boot"
}

9. Understand the complete request flow

For example, when you send a POST request:

1. Postman sends a request to Spring Boot.
2. StudentController receives the request.
3. Controller calls StudentService.
4. Service uses RestTemplate.
5. RestTemplate sends POST request to JSON Server.
6. JSON Server saves the student in db.json.
7. Response comes back to Spring Boot.

10. Important difference

Spring Boot | JSON Server
Java backend | Mock REST API
Handles business logic | Handles basic CRUD
Uses RestTemplate to communicate | Receives HTTP requests
Port 8080 | Port 3000

Important notes:

- This is a learning example, not a production-ready implementation.
- For POST, JSON Server generates IDs automatically in current versions if you omit the ID. Avoid hardcoding duplicate IDs.
- For production, use Spring Boot with MySQL or PostgreSQL instead of JSON Server.
- Add exception handling and proper HTTP response statuses before using this as a real application.

Next step: You can connect a React frontend to this Spring Boot application, so the complete architecture becomes:

React + Fetch API

Spring Boot REST API

JSON Server

db.json