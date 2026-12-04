const express = require("express");

const app = express();

const employeeRoutes = require("./routes/employeeRoutes");

// Middleware
app.use(express.json());

// Employee API routes
app.use("/api/employees", employeeRoutes); // decides end point and redirect to employeeRoutes

// Home route
app.get("/", (req, res) => {
    res.send("Employee REST API is running");
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});


// npm run start
// npm run dev
// node app.js all will run
//http://localhost:3000/api/employees
//http://localhost:3000/api/employees/1

//curl -X POST http://localhost:3000/api/employees ^
// -H "Content-Type: application/json" ^
// -d "{\"name\":\"Vijay\",\"email\":\"vijay@gmail.com\",\"department\":\"IT\",\"salary\":40000}"

// curl -X PUT http://localhost:3000/api/employees/1 ^
// -H "Content-Type: application/json" ^
// -d "{\"name\":\"Rahul Sharma\",\"email\":\"rahul@gmail.com\",\"department\":\"IT\",\"salary\":45000}"


//curl -X DELETE http://localhost:3000/api/employees/1
