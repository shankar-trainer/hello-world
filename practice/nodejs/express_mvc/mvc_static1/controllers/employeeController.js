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


// The Controller calls the Model and returns the response.

