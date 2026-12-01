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


// npm run start
// npm run dev
// node app.js all will run
//http://localhost:3000/api/employees