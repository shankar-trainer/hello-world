const express = require("express");

const router = express.Router();

const employeeController = require("../controllers/employeeController");

router.get("/", employeeController.getEmployees);

router.get("/:id", employeeController.getEmployee);

module.exports = router;


//Routes define API URLs and connect them to controllers.


