Module 4: Module 4 React.js Frontend Development

	Session 11 React Setup Components and Props
	
	Create a React project. Cover JSX
	the virtual DOM
	project structure
	and functional components.
	
	---
	Session 12 React Setup Components and Props
	
	Break a dashboard into reusable components. Practice props
	component composition	one-way data flow
	and responsive UI patterns.
	
	---
	
	Session 13 State Hooks and Forms
	Practice useState
	and lifting state. Use useEffect for side effects
	and a custom hook to reuse logic.
	
	---
	Session 14 State Hooks and Forms
	Build controlled and dynamic forms with validation. Use them for placement dashboard registration and profile screens.
	
	---
	
	Session 15 Routing and API Integration
	Set up React Router
	route parameters
	navigation
	and basic protected routes.
	
	---
	Session 16 Routing and API Integration
	
	Use Fetch and Axios to practice GET
	PUT
	empty
	POST
	and DELETE against a sample API. Handle loading
	and error states in a job listings screen.
	Assignment
	
	---
	Session 17 Shared State
	
	Use Context API and provider
	Demonstrate lazy loading
	and memoization.
	consumer patterns for shared state
	code splitting
	Ass
	---
	
	Session 18 Shared State
	
	Milestone Project 2: E-Commerce Storefront
	using the free Fake Store API as the data source
	show it in a store
	and manage a shopping cart
	Build a responsive e-commerce front end with React
	Learners fetch real product data
	and let users browse, search, filter, view details
	

---

Module 5: Module 5 Backend Development with Node.js & Express.js
Session 19 Node.js and Express Foundations
	
	Cover backend architecture
	APIs
	modules
	and file system operations.
	client–server communication
	and REST principles. Practice Node’s event-driven model
	npm
	
	---
	Session 20 Node.js and Express Foundations
	
	Set up an Express app. Build routes and practice request and response handling 
	and middleware execution order.
	status codes
	
	---
	Session 21 REST API Design and Middleware
	Design and implement employee CRUD endpoints. Add request validation and consistent error responses.
	
	---
	Session 22 REST API Design and Middleware
	Add custom logging middleware
	fits into the request lifecycle.
	and discuss how authentication middleware
	
	---
	Session 23 Employee Management API
	Configure environment variables,
	and debug requests in Postman.
	sanitize inputs
	
	---
	Session 24 Employee Management API
	Test valid
	and missing-record requests in Postman. Document endpoints and sample requests
	
	
	---
	
	Add custom logging middleware
	fits into the request lifecycle.
	and discuss how authentication middleware
	
	---
	
	Configure environment variables,
	and debug requests in Postman.
	sanitize inputs
	
	---
	Test valid
	and missing-record requests in Postman. Document endpoints and sample requests
	
---
Below is a practical guide to configuring environment variables, debugging API requests in Postman, and sanitizing inputs in a React + Node.js application.

1. Configure environment variables

Environment variables store configuration values such as API URLs, database credentials, and secret keys outside your source code.

A. React (Frontend)

If you're using Vite:

Create a .env file in your React project root:

env

VITE_API_URL=http://localhost:5000/api

Access it in React:

javascript

const API_URL = import.meta.env.VITE_API_URL;

async function getUsers() {
  const response = await fetch(`${API_URL}/users`);
  const data = await response.json();

  return data;
}

If you're using Create React App instead:

env

REACT_APP_API_URL=http://localhost:5000/api

Access it using:

javascript

process.env.REACT_APP_API_URL

Important: Never store passwords, database credentials, or private API keys in React environment variables. Frontend variables are visible to users.

B. Node.js (Backend)

Install dotenv:

bash

npm install dotenv

Create a .env file in your backend:

env

PORT=5000
NODE_ENV=development
DATABASE_URL=mongodb://localhost:27017/myapp
JWT_SECRET=your_secret_key

Configure your Express server:

javascript

require("dotenv").config();

const express = require("express");
const app = express();

app.use(express.json());

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

Add .env to .gitignore:

gitignore

node_modules/
.env

2. Debug API requests in Postman



Postman helps you test backend APIs independently of your React frontend.

Test requests in Postman using the Echo API | Postman Docs

How to Send JSON Object with POST Request

Store and reuse values using variables | Postman Docs

Introducing Postman · 0xShakhawat - The Hacker Who Always Gets In

![My Image](img1.jpg)

![My Image](img2.jpg)


Step 1: Start your Node.js server

bash

npm run dev

Example API:

javascript

app.get("/api/users", (req, res) => {
  res.status(200).json({
    success: true,
    users: ["John", "David"]
  });
});

Step 2: Test in Postman

- Method: GET
- URL: http://localhost:5000/api/users
- Click Send.

Expected response:

json

{
  "success": true,
  "users": ["John", "David"]
}

Step 3: Test POST requests

Example backend:

javascript

app.post("/api/users", (req, res) => {
  const { name, email } = req.body;

  res.status(201).json({
    message: "User created",
    user: { name, email }
  });
});

In Postman:

- Method: POST
- URL: http://localhost:5000/api/users
- Select Body → raw → JSON.

json

{
  "name": "John",
  "email": "john@gmail.com"
}

Step 4: Debug common errors

Status code | Meaning | What to check
200 | Success | Request completed
201 | Created | Resource created
400 | Bad Request | Invalid input
401 | Unauthorized | Authentication token
403 | Forbidden | Permissions
404 | Not Found | API endpoint
500 | Server Error | Backend logs

Useful debugging techniques:

- Check Postman request headers.
- Check the request body.
- Check the response body.
- Add console.log(req.body) temporarily.
- Check the terminal for backend errors.
- Verify the API URL and HTTP method.

3. Sanitize and validate inputs

Input sanitization helps prevent malicious or unwanted data from entering your application.

For example, users might submit:

json

{
  "name": "<script>alert('hack')</script>",
  "email": "invalid-email"
}

You should validate and sanitize inputs before processing them.

A. Install validation libraries

bash

npm install express-validator helmet

B. Validate inputs using express-validator

javascript

const { body, validationResult } = require("express-validator");

app.post(
  "/api/users",

  [
    body("name")
      .trim()
      .notEmpty()
      .withMessage("Name is required")
      .isLength({ max: 50 })
      .withMessage("Name is too long"),

    body("email")
      .trim()
      .isEmail()
      .withMessage("Enter a valid email")
      .normalizeEmail()
  ],

  (req, res) => {
    const errors = validationResult(req);

    if (!errors.isEmpty()) {
      return res.status(400).json({
        errors: errors.array()
      });
    }

    const { name, email } = req.body;

    res.status(201).json({
      message: "User created successfully",
      user: { name, email }
    });
  }
);

C. Add security middleware

javascript

const helmet = require("helmet");

app.use(helmet());
app.use(express.json({ limit: "10kb" }));

Helmet adds security-related HTTP headers.

D. Sanitize inputs in React

You can also validate user input on the frontend for a better user experience.

jsx

import { useState } from "react";

function UserForm() {
  const [name, setName] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    const cleanName = name.trim();

    if (!cleanName) {
      alert("Name is required");
      return;
    }

    console.log(cleanName);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />

      <button type="submit">Submit</button>
    </form>
  );
}

export default UserForm;

Remember: frontend validation improves usability, but backend validation is essential because frontend checks can be bypassed.

4. Recommended project structure

text

my-project/
│
├── frontend/
│   ├── .env
│   └── src/
│       ├── components/
│       └── services/
│
├── backend/
│   ├── .env
│   ├── .gitignore
│   └── src/
│       ├── routes/
│       ├── controllers/
│       ├── middleware/
│       ├── validators/
│       └── server.js
│
└── README.md

5. Practical checklist

Use this checklist when working on a React + Node.js project:

Implementation progress

0/11 completed

[ ]Configure React environment variables

[ ]Configure Node.js environment variables using dotenv

[ ]Add .env to .gitignore

[ ]Connect React frontend to backend API

[ ]Create GET and POST API endpoints

[ ]Test API endpoints using Postman

[ ]Debug request headers and JSON body

[ ]Validate email, name and other user inputs

[ ]Sanitize user input on the backend

[ ]Add Helmet security middleware

[ ]Test invalid inputs and error responses

Important security practices:

- Never expose backend secrets in React.
- Never trust user input.
- Use parameterized database queries to prevent SQL injection.
- Escape user-generated content when rendering HTML.
- Validate data on the backend even if React already validates it.
- Avoid logging passwords, tokens, or sensitive information.

Next step: Build a small React + Node.js CRUD application and use Postman to test every API endpoint, including invalid and malicious input scenarios.	
---

Express.js configuration files are used to manage application settings such as environment variables, database connections, ports, middleware, and API settings.

1. Recommended Express project structure

text

express-app/
│
├── config/
│   ├── database.js
│   ├── app.js
│   └── environment.js
│
├── controllers/
├── routes/
├── models/
├── middleware/
│
├── .env
├── .env.example
├── .gitignore
├── server.js
└── package.json

2. Configuration files

config/environment.js

Loads environment variables.

javascript

require("dotenv").config();

module.exports = {
    PORT: process.env.PORT || 3000,
    NODE_ENV: process.env.NODE_ENV || "development",
    JWT_SECRET: process.env.JWT_SECRET,
};

config/database.js

Example MongoDB configuration using Mongoose.

javascript

const mongoose = require("mongoose");

const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB connected successfully");
    } catch (error) {
        console.error("Database connection failed:", error.message);
        process.exit(1);
    }
};

module.exports = connectDB;

config/app.js

Express application configuration.

javascript

const express = require("express");
const cors = require("cors");
const helmet = require("helmet");

const app = express();

app.use(helmet());
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

module.exports = app;

3. Environment file

.env

env

PORT=5000
NODE_ENV=development

MONGO_URI=mongodb://127.0.0.1:27017/myapp

JWT_SECRET=your_secret_key

.env.example

env

PORT=
NODE_ENV=

MONGO_URI=

JWT_SECRET=

.gitignore

gitignore

node_modules/
.env
dist/
coverage/

4. Main server file

server.js

javascript

const app = require("./config/app");
const config = require("./config/environment");
const connectDB = require("./config/database");

const startServer = async () => {
    await connectDB();

    app.listen(config.PORT, () => {
        console.log(`Server running on port ${config.PORT}`);
    });
};

startServer();

5. Install dependencies

bash

npm install express dotenv mongoose cors helmet

6. Configuration file responsibilities

File | Responsibility
config/app.js | Express middleware configuration
config/database.js | Database connection
config/environment.js | Environment variables
.env | Private application settings
.env.example | Environment variable template
.gitignore | Excludes sensitive files
server.js | Starts the application

Recommendation: Keep configuration separate from business logic. This makes an Express application easier to maintain, test, and deploy across development, staging, and production environments.
