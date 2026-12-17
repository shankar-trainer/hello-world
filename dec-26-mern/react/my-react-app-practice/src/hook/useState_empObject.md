Here is a simple React example of an Employee object using useState and updating it with setState (state setter).

1. Employee object example

jsx

import { useState } from "react";

function Employee() {
  const [emp, setEmp] = useState({
    id: 101,
    name: "Rahul",
    salary: 25000,
    department: "IT"
  });

  const changeName = () => {
    setEmp({
      ...emp,
      name: "Amit"
    });
  };

  const increaseSalary = () => {
    setEmp({
      ...emp,
      salary: emp.salary + 5000
    });
  };

  return (
    <div className="container border border-primary p-4 mt-4 w-50">
      <h3>Employee Details</h3>

      <p>ID: {emp.id}</p>
      <p>Name: {emp.name}</p>
      <p>Salary: {emp.salary}</p>
      <p>Department: {emp.department}</p>

      <button className="btn btn-primary me-2" onClick={changeName}>
        Change Name
      </button>

      <button className="btn btn-success" onClick={increaseSalary}>
        Increase Salary
      </button>
    </div>
  );
}

export default Employee;

2. Important concept: Spread operator (...emp)

Suppose your employee object is:

js

{
  id: 101,
  name: "Rahul",
  salary: 25000,
  department: "IT"
}

If you write:

js

setEmp({
  name: "Amit"
});

The entire old object is replaced. Only name remains.

But if you write:

js

setEmp({
  ...emp,
  name: "Amit"
});

The old object is copied, and only the name is updated.

3. Output behavior

Employee Details

Property | Value
ID | 101
Name | Rahul
Salary | ₹25,000
Department | IT

Change Name  Increase Salary

 Reset Interactive demonstration of updating an employee object.

Remember these three points:

1. useState() stores the employee object.
2. setEmp() updates the employee object.
3. ...emp preserves the existing properties while updating selected properties.

Important: React does not have the old class-component setState() syntax in function components. With functional components, we use the setter returned by useState(), here called setEmp.