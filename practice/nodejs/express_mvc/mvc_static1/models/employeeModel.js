const employees = require("../data/employee");

// Get all employees
exports.getAllEmployees = () => {
    return employees;
};

// Get employee by ID
exports.getEmployeeById = (id) => {
    return employees.find(emp => emp.id === Number(id));
};

// Add employee
exports.addEmployee = (employee) => {
    const newEmployee = {
        id: employees.length
            ? Math.max(...employees.map(emp => emp.id)) + 1
            : 1,
        ...employee
    };

    employees.push(newEmployee);

    return newEmployee;
};

// Update employee
exports.updateEmployee = (id, data) => {
    const employee = employees.find(
        emp => emp.id === Number(id)
    );

    if (!employee) {
        return null;
    }

    Object.assign(employee, data, { id: employee.id });

    return employee;
};

// Delete employee
exports.deleteEmployee = (id) => {
    const index = employees.findIndex(
        emp => emp.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    return employees.splice(index, 1)[0];
};


//The Model gets employee information from the data source.