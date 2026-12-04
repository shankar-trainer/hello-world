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

app.js 
Client → Route → Controller → Model → Static Data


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


===========================================================
In your Express.js MVC project, `/api/employees` is the base endpoint that provides access to employee data.

The important thing to understand is that `/api/employees` does not directly access the employee array. Instead, the request passes through multiple layers:
app.js 
Client → Route → Controller → Model → Static Data

Let's understand exactly how this works.

# 1. How does `/api/employees` work?

Look at this line in `app.js`:

javascript

```javascript
app.use("/api/employees", employeeRoutes);
```

This line tells Express:

"When a request starts with `/api/employees`, send that request to `employeeRoutes.js`."

For example:

| Request URL | What happens |
| --- | --- |
| `/api/employees` | Goes to employee routes |
| `/api/employees/1` | Goes to employee routes with ID 1 |
| `/api/employees/2` | Goes to employee routes with ID 2 |

Think of `/api/employees` as the entrance to your employee API.

## 2. How does Express identify the endpoint?

Look at `routes/employeeRoutes.js`:

javascript

```javascript
const express = require("express");
const router = express.Router();

const employeeController =
    require("../controllers/employeeController");

router.get("/", employeeController.getEmployees);

router.get("/:id", employeeController.getEmployee);

router.post("/", employeeController.createEmployee);

router.put("/:id", employeeController.updateEmployee);

router.delete("/:id", employeeController.deleteEmployee);

module.exports = router;
```

Here, we define five routes.

Let's understand each one.

| HTTP method | Route | Controller function |
| --- | --- | --- |
| GET | `/` | getEmployees |
| GET | `/:id` | getEmployee |
| POST | `/` | createEmployee |
| PUT | `/:id` | updateEmployee |
| DELETE | `/:id` | deleteEmployee |

Remember that Express combines the base URL from `app.js` with the paths in `employeeRoutes.js`.

For example:

javascript

```javascript
router.get("/", employeeController.getEmployees);
```

Combined with:

javascript

```javascript
app.use("/api/employees", employeeRoutes);
```

The actual endpoint becomes:

text

```text
GET http://localhost:3000/api/employees
```

Similarly:

javascript

```javascript
router.get("/:id", employeeController.getEmployee);
```

Becomes:

text

```text
GET http://localhost:3000/api/employees/:id
```

Here, `:id` is a dynamic route parameter.

For example:

text

```text
/api/employees/1
/api/employees/2
/api/employees/3
```

Express reads the ID using:

javascript

```javascript
req.params.id
```

# 3. Understand the complete data flow

1. Client / Postman

Sends HTTP request

GET /api/employees

app.use("/api/employees", employeeRoutes)

2. Routes

employeeRoutes.js

Identifies which controller function to call

Calls controller function

3. Controller

employeeController.js

Handles request, validation and response

Calls model function

4. Model

employeeModel.js

Performs CRUD operations

Reads or modifies array

5. Static Data

data/employee.js

Employees stored in JavaScript array

Response travels back

Model → Controller → Client

Let's understand this flow with actual examples.

# 4. GET – Get all employees

Suppose you send this request from Postman:

http

```http
GET http://localhost:3000/api/employees
```

Step 1: app.js

Express receives the request.

javascript

```javascript
app.use("/api/employees", employeeRoutes);
```

It forwards the request to `employeeRoutes.js`.

Step 2: employeeRoutes.js

Express matches:

javascript

```javascript
router.get("/", employeeController.getEmployees);
```

It calls the `getEmployees` controller function.

Step 3: employeeController.js

javascript

```javascript
exports.getEmployees = (req, res) => {

    const employees = Employee.getAllEmployees();

    res.status(200).json({
        success: true,
        data: employees
    });

};
```

This line is important:

javascript

```javascript
Employee.getAllEmployees();
```

The controller asks the model to retrieve all employees.

Step 4: employeeModel.js

javascript

```javascript
exports.getAllEmployees = () => {
    return employees;
};
```

The model returns the employee array.

Where does `employees` come from?

javascript

```javascript
const employees = require("../data/employee");
```

Step 5: employee.js

The original array is:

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
    }
];

module.exports = employees;
```

The array travels back to the controller.

The controller sends it to Postman using:

javascript

```javascript
res.status(200).json({
    success: true,
    data: employees
});
```

Response: 200 OKjson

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
        },
        {
            "id": 2,
            "name": "Amit",
            "email": "amit@gmail.com",
            "department": "HR",
            "salary": 25000
        }
    ]
}
```

# 5. GET by ID – Get a single employee

Suppose you send:

http

```http
GET http://localhost:3000/api/employees/2
```

Step 1: Route

javascript

```javascript
router.get("/:id", employeeController.getEmployee);
```

Express identifies `2` as the ID.

Step 2: Controller

javascript

```javascript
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
```

Here:

javascript

```javascript
req.params.id
```

Contains:

text

```text
2
```

The controller passes this ID to the model.

Step 3: Model

javascript

```javascript
exports.getEmployeeById = (id) => {

    return employees.find(emp => emp.id === Number(id));

};
```

Let's understand this:

javascript

```javascript
employees.find(emp => emp.id === Number(id));
```

- `employees.find()` searches the array.
- `emp` represents each employee object.
- `emp.id` accesses the employee ID.
- `Number(id)` converts the route parameter from string to number.
- `===` checks whether both IDs match.

For ID 2, it finds Amit.

Step 4: Response

json

```json
{
    "success": true,
    "data": {
        "id": 2,
        "name": "Amit",
        "email": "amit@gmail.com",
        "department": "HR",
        "salary": 25000
    }
}
```

# 6. POST – Add a new employee

Suppose Postman sends:

http

```http
POST http://localhost:3000/api/employees
```

Request body:

json

```json
{
    "name": "Vijay",
    "email": "vijay@gmail.com",
    "department": "IT",
    "salary": 40000
}
```

Step 1: Middleware in app.js

javascript

```javascript
app.use(express.json());
```

This middleware converts incoming JSON request bodies into JavaScript objects.

Without it, `req.body` would generally be undefined for JSON requests.

Step 2: Route

javascript

```javascript
router.post("/", employeeController.createEmployee);
```

Step 3: Controller

javascript

```javascript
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
```

Here:

javascript

```javascript
req.body
```

Contains the JSON data sent from Postman.

The controller extracts the fields and sends them to the model.

Step 4: Model

javascript

```javascript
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
```

What happens here?

1. Generates a new employee ID.
2. Combines the ID with the incoming employee data.
3. Adds the new object to the existing array using `push()`.
4. Returns the newly created employee.

Before POST:

javascript

```javascript
[
    { id: 1, name: "Rahul" },
    { id: 2, name: "Amit" }
]
```

After POST:

javascript

```javascript
[
    { id: 1, name: "Rahul" },
    { id: 2, name: "Amit" },
    { id: 3, name: "Vijay" }
]
```

Response: 201 Createdjson

```json
{
    "success": true,
    "message": "Employee created successfully",
    "data": {
        "id": 3,
        "name": "Vijay",
        "email": "vijay@gmail.com",
        "department": "IT",
        "salary": 40000
    }
}
```

Important: `employees.push()` modifies the original array in memory. It does not create a new file or permanently save the employee.

# 7. PUT – Update an employee

Suppose you want to update Rahul's salary.

Request:

http

```http
PUT http://localhost:3000/api/employees/1
```

Body:

json

```json
{
    "name": "Rahul Sharma",
    "email": "rahul@gmail.com",
    "department": "IT",
    "salary": 45000
}
```

Step 1: Route

javascript

```javascript
router.put("/:id", employeeController.updateEmployee);
```

Step 2: Controller

javascript

```javascript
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
```

The controller sends two things to the model:

- Employee ID from `req.params.id`.
- New employee data from `req.body`.

Step 3: Model

javascript

```javascript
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
```

Understand these lines:

javascript

```javascript
const employee = employees.find(
    emp => emp.id === Number(id)
);
```

Finds the existing employee.

Then:

javascript

```javascript
Object.assign(employee, data, { id: employee.id });
```

Updates the existing employee object with the new data while preserving the original ID.

Before:

javascript

```javascript
{
    id: 1,
    name: "Rahul",
    salary: 30000
}
```

After:

javascript

```javascript
{
    id: 1,
    name: "Rahul Sharma",
    salary: 45000
}
```

The updated object is returned to the controller.

Response: 200 OK# 8. DELETE – Delete an employee

Suppose you want to delete employee ID 2.

Request:

http

```http
DELETE http://localhost:3000/api/employees/2
```

Step 1: Route

javascript

```javascript
router.delete("/:id", employeeController.deleteEmployee);
```

Step 2: Controller

javascript

```javascript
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

Step 3: Model

javascript

```javascript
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

Understand:

javascript

```javascript
employees.findIndex(...)
```

Finds the position of the employee in the array.

For example:

javascript

```javascript
[
    { id: 1, name: "Rahul" },
    { id: 2, name: "Amit" },
    { id: 3, name: "Priya" }
]
```

If the ID is 2, the index is 1.

Then:

javascript

```javascript
employees.splice(index, 1);
```

Removes one employee from that position.

The deleted employee is returned to the controller.

Response: 200 OK# 9. Understand the role of each file

This is the most important part of MVC.

| File | Responsibility | Example |
| --- | --- | --- |
| `app.js` | Starts server and registers middleware/routes | `app.use()` |
| `employeeRoutes.js` | Identifies the endpoint | `router.get()` |
| `employeeController.js` | Handles HTTP requests and responses | `req`, `res` |
| `employeeModel.js` | Performs data operations | `find()`, `push()`, `splice()` |
| `employee.js` | Stores employee data | JavaScript array |

Think about it this way:

- Routes: Which operation should happen?
- Controller: What should happen when the request arrives?
- Model: How should the data be accessed or changed?
- Data: Where is the actual information stored?

# 10. Test your understanding

Let's check whether you understand the complete data flow.

MVC knowledge check

0/4 answered

1. When you send GET /api/employees, which file identifies the matching endpoint?

app.js only

employeeRoutes.js

employeeModel.js

2. Where does req.body get its JSON data from?

The Postman request body, parsed by express.json()

The employee.js array

The URL parameter

3. Which file actually adds an employee to the array?

Controller

Routes

Model

4. What does req.params.id contain for /api/employees/5?

The entire employee object

The string '5'

The number 5 automatically

 Check answers

One final concept to remember: In this project, the Model is not communicating with MySQL or MongoDB. It is directly working with a JavaScript array imported from `employee.js`.

That is why CRUD works without a database. However, all modifications exist only in the running Node.js process and disappear when the server restarts.