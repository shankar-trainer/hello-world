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


//Routes define API URLs and connect them to controllers.


