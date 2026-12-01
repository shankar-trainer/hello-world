const employees = require("../data/employee");

exports.getAllEmployees = () => {
    return employees;
};

exports.getEmployeeById = (id) => {
    return employees.find(
        emp => emp.id === Number(id)
    );
};
//The Model gets employee information from the data source.