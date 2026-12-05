# Express.js REST API with MVC and Static Employee Data (employee.js)

Let's create an Express.js REST API using the MVC architecture, where employee data is stored in a static JavaScript file instead of MySQL or MongoDB.

We will implement complete CRUD operations:

- GET – Get all employees
- GET by ID – Get a single employee
- POST – Add a new employee
- PUT – Update an employee
- DELETE – Delete an employee

## 1. Project structure

text

```text
express-employee-mvc/
│
├── data/
│   └── employee.js
│
├── models/
│   └── employeeModel.js
│
├── controllers/
│   └── employeeController.js
│
├── routes/
│   └── employeeRoutes.js
│
├── app.js
└── package.json
```

## 2. Install Express

bash

```bash
npm init -y
npm install express
npm install --save-dev nodemon
```

## 3. Static data – data/employee.js

Here we store employee data in a JavaScript array.

javascript

```javascript
const employees = [
    {
        id: 1,
        name: "Rahul",
        email: "rahul@gmail.com",
        department: "IT",
        salary: 30000
    },
    {
        id: 2,
        name: "Amit",
        email: "amit@gmail.com",
        department: "HR",
        salary: 25000
    },
    {
        id: 3,
        name: "Priya",
        email: "priya@gmail.com",
        department: "Finance",
        salary: 35000
    }
];

module.exports = employees;
```

## 4. Model – models/employeeModel.js

The Model handles operations on employee data.

javascript

```javascript
const employees = require("../data/employee");

// Get all employees
exports.getAllEmployees = () => {
    return employees;
};

// Get employee by ID
exports.getEmployeeById = (id) => {
    return employees.find(emp => emp.id === Number(id));
};

// Add employee
exports.addEmployee = (employee) => {
    const newEmployee = {
        id: employees.length
            ? Math.max(...employees.map(emp => emp.id)) + 1
            : 1,
        ...employee
    };

    employees.push(newEmployee);

    return newEmployee;
};

// Update employee
exports.updateEmployee = (id, data) => {
    const employee = employees.find(
        emp => emp.id === Number(id)
    );

    if (!employee) {
        return null;
    }

    Object.assign(employee, data, { id: employee.id });

    return employee;
};

// Delete employee
exports.deleteEmployee = (id) => {
    const index = employees.findIndex(
        emp => emp.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    return employees.splice(index, 1)[0];
};
```

## 5. Controller – controllers/employeeController.js

The Controller handles HTTP requests and responses.

javascript

```javascript
const Employee = require("../models/employeeModel");

// GET all employees
exports.getEmployees = (req, res) => {
    const employees = Employee.getAllEmployees();

    res.status(200).json({
        success: true,
        data: employees
    });
};

// GET employee by ID
exports.getEmployee = (req, res) => {
    const employee = Employee.getEmployeeById(req.params.id);

    if (!employee) {
        return res.status(404).json({
            success: false,
            message: "Employee not found"
        });
    }

    res.status(200).json({
        success: true,
        data: employee
    });
};

// POST create employee
exports.createEmployee = (req, res) => {
    const { name, email, department, salary } = req.body;

    if (!name || !email || !department || salary == null) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const employee = Employee.addEmployee({
        name,
        email,
        department,
        salary
    });

    res.status(201).json({
        success: true,
        message: "Employee created successfully",
        data: employee
    });
};

// PUT update employee
exports.updateEmployee = (req, res) => {
    const employee = Employee.updateEmployee(
        req.params.id,
        req.body
    );

    if (!employee) {
        return res.status(404).json({
            success: false,
            message: "Employee not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Employee updated successfully",
        data: employee
    });
};

// DELETE employee
exports.deleteEmployee = (req, res) => {
    const employee = Employee.deleteEmployee(req.params.id);

    if (!employee) {
        return res.status(404).json({
            success: false,
            message: "Employee not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Employee deleted successfully",
        data: employee
    });
};
```

## 6. Routes – routes/employeeRoutes.js

Routes connect API endpoints to controller functions.

javascript

```javascript
const express = require("express");

const router = express.Router();

const employeeController = require("../controllers/employeeController");

// GET all
router.get("/", employeeController.getEmployees);

// GET by ID
router.get("/:id", employeeController.getEmployee);

// POST
router.post("/", employeeController.createEmployee);

// PUT
router.put("/:id", employeeController.updateEmployee);

// DELETE
router.delete("/:id", employeeController.deleteEmployee);

module.exports = router;
```

## 7. Main file – app.js

javascript

```javascript
const express = require("express");

const app = express();

const employeeRoutes = require("./routes/employeeRoutes");

// Middleware
app.use(express.json());

// Employee API routes
app.use("/api/employees", employeeRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Employee REST API is running");
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

## 8. Configure package.json

Add the scripts:

json

```json
"scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
}
```

## 9. Run the application

bash

```bash
npm run dev
```

Server runningtext

```text
http://localhost:3000
```

## 10. Test REST APIs using Postman

Base URL:

text

```text
http://localhost:3000/api/employees
```

| HTTP Method | Endpoint | Operation |
| --- | --- | --- |
| GET | `/api/employees` | Get all employees |
| GET | `/api/employees/1` | Get employee by ID |
| POST | `/api/employees` | Add employee |
| PUT | `/api/employees/1` | Update employee |
| DELETE | `/api/employees/1` | Delete employee |

### POST – Add employee

Body → raw → JSON:

json

```json
{
    "name": "Vijay",
    "email": "vijay@gmail.com",
    "department": "IT",
    "salary": 40000
}
```

### PUT – Update employee

json

```json
{
    "name": "Rahul Sharma",
    "email": "rahul@gmail.com",
    "department": "IT",
    "salary": 45000
}
```

### GET – Expected response

json

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "name": "Rahul",
            "email": "rahul@gmail.com",
            "department": "IT",
            "salary": 30000
        }
    ]
}
```

## 11. Understand the MVC architecture

Postman / Client

HTTP Request

Routes

employeeRoutes.js

Controller

employeeController.js

Model

employeeModel.js

Static Data

employee.js (Array)

## 12\. Important: How does static data work?

When you use:

javascript

```javascript
const employees = require("../data/employee");
```

Node.js loads the employee array from `employee.js`.

When you perform:

javascript

```javascript
employees.push(newEmployee);
```

The new employee is added to the array in memory.

Important limitations:

- Data is not permanently saved.
- Restarting the server resets the data to the original array.
- Changes are shared across requests handled by the same Node.js process.
- This approach is suitable for learning and API practice, not production storage.

You have now built a complete Express.js REST API using MVC and static employee data, without Axios or a database.