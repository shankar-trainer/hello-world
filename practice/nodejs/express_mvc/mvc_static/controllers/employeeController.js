const Employee = require("../models/employeeModel");

exports.getEmployees = (req, res) => {

    const employees = Employee.getAllEmployees();

    res.status(200).json({
        message: "Employees fetched successfully",
        data: employees
    });

};

// GET employee by ID
exports.getEmployee = (req, res) => {
    const employee = Employee.getEmployeeById(req.params.id);
    res.status(200).json({
        message: "employee found ",
        data: employee
    });
};


// // GET employee by ID
// exports.getEmployee = (req, res) => {
//     const employee = Employee.getEmployeeById(req.params.id);

//     if (!employee) {
//         return res.status(404).json({
//             success: false,
//             message: "Employee not found"
//         });
//     }

//     res.status(200).json({
//         success: true,
//         data: employee
//     });
// };



// The Controller calls the Model and returns the response.


// exports.getEmployees = (req, res) => {
//     const employees = Employee.getAllEmployees();

//     res.status(200).json({
//         success: true,
//         data: employees
//     });
// };
