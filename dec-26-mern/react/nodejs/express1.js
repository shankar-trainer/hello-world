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


app.listen(5000)