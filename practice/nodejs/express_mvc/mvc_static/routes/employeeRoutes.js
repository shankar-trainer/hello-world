const express = require("express");

const router = express.Router();

const employeeController = require("../controllers/employeeController");

router.get("/", employeeController.getEmployees);
// not use employeeController.getEmployees() -- here () call calls the function immediately, without Express passing req and resp.

// employeeController.getEmployees
// You pass the function to Express.
// Express calls it when someone sends a GET request.
// Express automatically passes req and res.


router.get("/:id", employeeController.getEmployee);

module.exports = router;


//Routes define API URLs and connect them to controllers.
