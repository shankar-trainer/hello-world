in App.jsx

import  AddEmployees  from "./context/employeecontext/AddEmployees"
import { EmployeeProvider } from "./context/employeecontext/EmployeeContext"
import  EmployeeList  from "./context/employeecontext/EmployeeList"


      <EmployeeProvider>
        <AddEmployees></AddEmployees>
        <EmployeeList></EmployeeList>
      </EmployeeProvider>