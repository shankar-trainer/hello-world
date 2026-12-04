# What is Express.js MVC?

Express.js MVC is a way of organizing an Express.js application into separate parts so that the code is clean, reusable, and easy to maintain.

MVC stands for:

- M – Model
- V – View
- C – Controller

Express.js is a Node.js framework used to build web applications and REST APIs. MVC is an architectural pattern that we can use with Express.js.

## 1. Understand MVC with a simple example

    Suppose you are building an Employee Management System.

    You want to display all employees.

    How does the application work?

    Client (Postman / Browser)

        GET /api/employees

    Route

        Which controller should handle this request?

    Controller

        Handles request and response

    Model

        Gets employee data

        Data Source

        MySQL / MongoDB / Static JavaScript Array

        JSON Response to Client

## 2. What is Model?

Model handles data and data-related operations.

For example, `employeeModel.js`:

javascript

```javascript
const employees = require("../data/employee");

exports.getAllEmployees = () => {
    return employees;
};

exports.getEmployeeById = (id) => {
    return employees.find(
        emp => emp.id === Number(id)
    );
};
```

The Model gets employee information from the data source.

## 3. What is View?

View is responsible for displaying data to the user.

In a traditional Express MVC application, View can be an HTML page rendered using EJS, Pug, or another template engine.

Example:

HTMLWrap linesCopy codePreview

```html
<h1>Employee Management</h1>

<p>Employee Name: Rahul</p>
```

But in a REST API, we generally don't use HTML views. Instead, we return JSON responses.

Example:

javascript

```javascript
res.json({
    id: 1,
    name: "Rahul",
    department: "IT"
});
```

Here, the frontend (React, Angular, etc.) displays the data.

## 4. What is Controller?

Controller handles client requests and sends responses.

Example: `employeeController.js`

javascript

```javascript
const Employee = require("../models/employeeModel");

exports.getEmployees = (req, res) => {

    const employees = Employee.getAllEmployees();

    res.status(200).json({
        message: "Employees fetched successfully",
        data: employees
    });

};
```

The Controller calls the Model and returns the response.

## 5. What are Routes?

Routes define API URLs and connect them to controllers.

Example: `employeeRoutes.js`

javascript

```javascript
const express = require("express");

const router = express.Router();

const employeeController = require("../controllers/employeeController");

router.get("/", employeeController.getEmployees);

router.get("/:id", employeeController.getEmployee);

module.exports = router;
```

## 6. Complete project structure

text

```text
employee-project/
│
├── data/
│   └── employee.js
│
├── models/
│   └── employeeModel.js
│
├── views/
│   └── employee.ejs
│
├── controllers/
│   └── employeeController.js
│
├── routes/
│   └── employeeRoutes.js
│
└── app.js
```

## 7. Difference between MVC and normal Express

| Normal Express | Express MVC |
| --- | --- |
| Code can be in one file | Code separated into files |
| Difficult to maintain as project grows | Easier to maintain |
| Business logic mixed with routes | Business logic separated |
| Less organized | Organized architecture |
| Suitable for small examples | Suitable for structured applications |

## 8. Why do we use MVC?

1. Code reusability: We can reuse Model functions.
2. Easy maintenance: Changes in one part don't require changing everything.
3. Separation of concerns: Each file has a specific responsibility.
4. Scalability: Easier to add new features.
5. Teamwork: Developers can work on different parts independently.

## 9\. Remember MVC in one sentence

| Component | Responsibility |
| --- | --- |
| Model | Handles data |
| View | Displays data |
| Controller | Handles request and response |
| Routes | Defines API endpoints |

Real-world example:

When a user requests `/api/employees`:

1. Route identifies the API.
2. Controller handles the request.
3. Model fetches employee data.
4. Controller sends JSON response.
5. Client displays the employees.

One important point: MVC is not a feature built into Express.js. It is an architecture that developers implement themselves using folders and files.