    
---
var express = require('express')

var app = express()
app.use(express.json())
var employee = require('./employee')

app.get("/", function (req, resp) {
  resp.write("hello world");
  resp.end();
})

app.get("/emp", function (req, resp) {
  // resp.json(employee);
  if (employee.length === 0) {
    return resp.status(404).send('no data present')
  }
  else {
    return resp.status(302).send(employee)
  }
})
//
app.get("/emp/:id", function (req, resp) {
  var id1 = req.params.id

  var e = employee.find((a) => {
    return a.id === parseInt(id1)
  })
  if (isNaN(id1)) {
    return resp.status(404).send(id1 + '   id must be number ')
  }
  else if (!e) {
    return resp.status(404).send(' record not found with id  ' + id1)
  }
  else {
    //return resp.send(e)
    return resp.status(302).send(e)
  }
  //   resp.json(employee);
})

app.post("/emp", (req, resp) => {
  const new1 = {
    id: Number(req.body.id),
    name: req.body.name,
    salary: req.body.salary,
  }

  var e1 = employee.find((a) => {
    return a.id === new1.id
  })

  if (req.body.id === "") {
    return resp.status(404).send('invalid id cannot be blank')
  }
  else if (isNaN(req.body.id)) {
    return resp.status(404).send('id must be number')
  }
  else if (new1.id <= 0) {
    return resp.status(404).send('invalid id cannot be zero or negative')
  }
  else if (!e1) {
    return resp.status(404).send('id already present ')
  }

  employee.push(new1)
  return resp.status(201).send(new1)
})


app.put("/emp", (req, resp) => {
  const new1 = {
    id: Number(req.body.id),
    name: req.body.name,
    salary: req.body.salary,
  }

  var e1 = employee.find((a) => {
    return a.id === new1.id
  })

  if (req.body.id === "") {
    return resp.status(404).send('invalid id cannot be blank')
  }
  else if (isNaN(req.body.id)) {
    return resp.status(404).send('id must be number')
  }
  else if (new1.id <= 0) {
    return resp.status(404).send('invalid id cannot be zero or negative')
  }
  else if (!e1) {
    return resp.status(404).send('id not  present ')
  }
  else {
    employee.splice(e1)
    employee.push(new1)
    return resp.status(201).send(new1)
  }
})

app.delete("/emp/:id", function (req, resp) {
  var id1 = req.params.id

  var e = employee.find((a) => {
    return a.id === parseInt(id1)
  })
  if (isNaN(id1)) {
    return resp.status(404).send(id1 + '   id must be number ')
  }
  else if (!e) {
    return resp.status(404).send(' record not found with id  ' + id1)
  }
  else {
    employee.splice(e)
    return resp.status(302).send(e)
  }
})

app.listen(5000)

Your Express.js code is implementing a basic Employee Management REST API (CRUD operations). However, there are a few logical mistakes that will prevent some operations from working correctly.

Let's understand and fix them.

1. Mistakes in your code

Mistake 1: POST API condition is incorrect

You wrote:

js

else if (!e1) {
  return resp.status(404).send('id already present ')
}

This condition is reversed.

- e1 exists → ID is already present.
- !e1 → ID does not exist, so you can insert the employee.

Correct condition:

js

else if (e1) {
  return resp.status(409).send('id already present')
}

Mistake 2: PUT API splice is incorrect

You wrote:

js

employee.splice(e1)

splice() requires an array index, not an employee object.

Correct:

js

var index = employee.findIndex((a) => a.id === new1.id)

employee.splice(index, 1, new1)

This replaces the existing employee.

Mistake 3: DELETE API splice is incorrect

You wrote:

js

employee.splice(e)

Again, e is an employee object, not an index.

Correct:

js

var index = employee.findIndex((a) => a.id === parseInt(id1))

employee.splice(index, 1)

Mistake 4: HTTP status codes

You are using 302 for successful GET requests.

Instead, use:

- 200 – Successful GET, PUT or DELETE.
- 201 – Successfully created employee.
- 400 – Invalid input.
- 404 – Employee not found.
- 409 – Duplicate employee ID.

2. Corrected complete code

Here is your corrected Express.js code:

javascript


var express = require('express')

var app = express()
app.use(express.json())

var employee = require('./employee')

// GET all employees
app.get("/", function (req, resp) {
  resp.send("hello world")
})

// GET all employees
app.get("/emp", function (req, resp) {

  if (employee.length === 0) {
    return resp.status(404).send('no data present')
  }
  else {
    return resp.status(200).send(employee)
  }
})

// GET employee by ID
app.get("/emp/:id", function (req, resp) {

  var id1 = req.params.id

  if (isNaN(id1) || id1.trim() === "") {
    return resp.status(400).send('id must be number')
  }

  var e = employee.find((a) => {
    return a.id === Number(id1)
  })

  if (!e) {
    return resp.status(404).send('record not found with id ' + id1)
  }
  else {
    return resp.status(200).send(e)
  }
})

// POST - Insert employee
app.post("/emp", (req, resp) => {

  const new1 = {
    id: Number(req.body.id),
    name: req.body.name,
    salary: req.body.salary,
  }

  var e1 = employee.find((a) => {
    return a.id === new1.id
  })

  if (req.body.id === "" || req.body.id == null) {
    return resp.status(400).send('invalid id cannot be blank')
  }
  else if (isNaN(req.body.id)) {
    return resp.status(400).send('id must be number')
  }
  else if (new1.id <= 0) {
    return resp.status(400).send('invalid id cannot be zero or negative')
  }
  else if (e1) {
    return resp.status(409).send('id already present')
  }

  employee.push(new1)

  return resp.status(201).send(new1)
})

// PUT - Update employee
app.put("/emp", (req, resp) => {

  const new1 = {
    id: Number(req.body.id),
    name: req.body.name,
    salary: req.body.salary,
  }

  var index = employee.findIndex((a) => {
    return a.id === new1.id
  })

  if (req.body.id === "" || req.body.id == null) {
    return resp.status(400).send('invalid id cannot be blank')
  }
  else if (isNaN(req.body.id)) {
    return resp.status(400).send('id must be number')
  }
  else if (new1.id <= 0) {
    return resp.status(400).send('invalid id cannot be zero or negative')
  }
  else if (index === -1) {
    return resp.status(404).send('id not present')
  }
  else {
    employee.splice(index, 1, new1)
    return resp.status(200).send(new1)
  }
})

// DELETE - Delete employee
app.delete("/emp/:id", function (req, resp) {

  var id1 = req.params.id

  if (isNaN(id1) || id1.trim() === "") {
    return resp.status(400).send('id must be number')
  }

  var index = employee.findIndex((a) => {
    return a.id === Number(id1)
  })

  if (index === -1) {
    return resp.status(404).send('record not found with id ' + id1)
  }
  else {
    var e = employee.splice(index, 1)
    return resp.status(200).send(e[0])
  }
})

app.listen(5000, () => {
  console.log('Server running on port 5000')
})


3. CRUD API summary

Method | URL | Operation
GET | /emp | Get all employees
GET | /emp/1 | Get employee by ID
POST | /emp | Insert employee
PUT | /emp | Update employee
DELETE | /emp/1 | Delete employee

4. Important JavaScript concepts to remember

Method | Purpose
find() | Returns the matching object
findIndex() | Returns the index of the matching object
push() | Adds an object to the array
splice() | Removes or replaces array elements
Number() | Converts a value into a number
isNaN() | Checks whether a value is not a valid number

One important point:

find() returns an object, whereas findIndex() returns an index.

For example:

js

var e = employee.find(a => a.id === 1)
var index = employee.findIndex(a => a.id === 1)

- e → Employee object.
- index → Position of employee in the array.

This is why splice(index, 1) works but splice(e) does not.

My suggestion: Practise these five APIs in Postman. Once you understand GET, POST, PUT and DELETE, you will have a strong foundation in Express.js REST APIs.
