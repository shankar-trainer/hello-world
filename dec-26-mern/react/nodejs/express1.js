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