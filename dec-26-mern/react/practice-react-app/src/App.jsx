import { AddUsers } from "./axios/AddUsers"
import { SearchUsers } from "./axios/SearchUsers"
import { StudentGetAll } from "./axios/StudentGetAll"
import { AgeComponent } from "./context/age/AgeComponent"
import { AgeProvider } from "./context/age/AgeProvider"
import Profile1 from "./context/context1/Profile1"
import Profile2 from "./context/context1/Profile2"
import { UserContext } from "./context/context1/UserContext"
import UserProvider from "./context/context1/UserProvider"
import AddEmployees from "./context/employeecontext/AddEmployees"
import { EmployeeProvider } from "./context/employeecontext/EmployeeContext"
import EmployeeList from "./context/employeecontext/EmployeeList"
//import { EmployeeProvider } from './employeecontext/EmployeeContext';

import { Book } from "./context/example1/Book"
import { BookContext } from "./context/example1/BookContext"
import { FruitContext } from "./context/fruit/FruitContext"
import { FruitProvider } from "./context/fruit/FruitProvider"
import { MyFruit } from "./context/fruit/MyFruit"
import { UserComponent } from "./context/usercontext/UserComponent"
//import { UserProvider } from "./context/usercontext/UserProvider"
import { UserDisplay } from "./context/usercontext/UserDisplay"
import { Student_Add } from "./fetch/Student_Add"
import { Student_Search } from "./fetch/Student_Search"
import { Students } from "./fetch/Students"
import { Students_axios } from "./fetch/Students_axios"
import { Counter } from "./hook/custom_hook/Counter"
import MemoApp from "./memo/MemoApp"
import { Timer1 } from "./ref/Timer1"
import { Timer2 } from "./ref/Timer2"

export const App = () => {
  const user = {
    name: "John",
    age: 25
  };

  return (
    <div>
      {/* <div className="border bg-info text-primary p-5 m-5">
            <h1> hello world</h1>
      </div> */}

      {/* <Timer1></Timer1> */}
      {/* <Timer2></Timer2> */}
      {/* <Students></Students> */}

      {/* <Students_axios></Students_axios> */}

      {/* <AgeProvider>
        <AgeComponent></AgeComponent>
      </AgeProvider> */}

      {/*       
      <UserContext.Provider value={user}>
        <Profile1></Profile1>
        <Profile2></Profile2>
      </UserContext.Provider> */}

      {/* <UserContext.Provider value={user}>
        <Profile1></Profile1>
        <Profile2></Profile2>
      </UserContext.Provider> */}
      {/*      
      <UserProvider>
      </UserProvider> */}



      {/* <FruitProvider>
      </FruitProvider>

      <FruitContext.Provider value="orange">
        <MyFruit></MyFruit>
      </FruitContext.Provider>  */}

      {/* <BookContext.Provider value="react for beginner">
        <Book></Book>
      </BookContext.Provider> */}

      {/* <EmployeeProvider>
        <AddEmployees></AddEmployees>
        <EmployeeList></EmployeeList>
      </EmployeeProvider> */}

      {/*     
        <UserProvider>
          <div className="col-6">
            <UserComponent />
          </div>
          <div className="col-6">
            <UserDisplay />
          </div>
        </UserProvider> */}

      {/* <Student_Add></Student_Add> */}
      {/* <Student_Search></Student_Search> */}
      {/* <StudentGetAll></StudentGetAll> */}
      {/* <AddUsers></AddUsers> */}

{/* <SearchUsers></SearchUsers>
<Counter></Counter> */}
<MemoApp></MemoApp>
    </div>
  )
}


