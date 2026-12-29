// import { useState } from 'react'
// import heroImg from './assets/hero.png'
// import reactLogo from './assets/react.svg'
// import viteLogo from './assets/vite.svg'
// import './App.css'

// function App() {
//   const [count, setCount] = useState(0)

//   return (
//     <>
//       <section id="center">
//         <div className="hero">
//           <img src={heroImg} className="base" width="170" height="179" alt="" />
//           <img src={reactLogo} className="framework" alt="React logo" />
//           <img src={viteLogo} className="vite" alt="Vite logo" />
//         </div>
//         <div>
//           <h1>Get started</h1>
//           <p>
//             Edit <code>src/App.jsx</code> and save to test <code>HMR</code>
//           </p>
//         </div>
//         <button
//           type="button"
//           className="counter"
//           onClick={() => setCount((count) => count + 1)}
//         >
//           Count is {count}
//         </button>
//       </section>

//       <div className="ticks"></div>

//       <section id="next-steps">
//         <div id="docs">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#documentation-icon"></use>
//           </svg>
//           <h2>Documentation</h2>
//           <p>Your questions, answered</p>
//           <ul>
//             <li>
//               <a href="https://vite.dev/" target="_blank">
//                 <img className="logo" src={viteLogo} alt="" />
//                 Explore Vite
//               </a>
//             </li>
//             <li>
//               <a href="https://react.dev/" target="_blank">
//                 <img className="button-icon" src={reactLogo} alt="" />
//                 Learn more
//               </a>
//             </li>
//           </ul>
//         </div>
//         <div id="social">
//           <svg className="icon" role="presentation" aria-hidden="true">
//             <use href="/icons.svg#social-icon"></use>
//           </svg>
//           <h2>Connect with us</h2>
//           <p>Join the Vite community</p>
//           <ul>
//             <li>
//               <a href="https://github.com/vitejs/vite" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#github-icon"></use>
//                 </svg>
//                 GitHub
//               </a>
//             </li>
//             <li>
//               <a href="https://chat.vite.dev/" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#discord-icon"></use>
//                 </svg>
//                 Discord
//               </a>
//             </li>
//             <li>
//               <a href="https://x.com/vite_js" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#x-icon"></use>
//                 </svg>
//                 X.com
//               </a>
//             </li>
//             <li>
//               <a href="https://bsky.app/profile/vite.dev" target="_blank">
//                 <svg
//                   className="button-icon"
//                   role="presentation"
//                   aria-hidden="true"
//                 >
//                   <use href="/icons.svg#bluesky-icon"></use>
//                 </svg>
//                 Bluesky
//               </a>
//             </li>
//           </ul>
//         </div>
//       </section>

//       <div className="ticks"></div>
//       <section id="spacer"></section>
//     </>
//   )
// }

// import './App.css'
import { NavLink, Route, Routes } from 'react-router'
import { AddStudentData } from './axios/AddStudentData'
import { AllStudentData } from './axios/AllStudentsData'
import { SearchStudent } from './axios/SearchStudent'
import MyBook from './Book/MyBook'
import Counter from './employee/Counter'
import Employee from './employee/Employee'
import AddStudent from './fetch/AddStudent'
import { Student } from './fetch/student'
import { StudentSearch } from './fetch/StudentSearch'
import { CustomerForm } from './form/CustomerForm'
import { UserForm } from './form/UserForm'
import { Address } from './person/Address'
import MyCounter from './person/MyCounter'
import { Person } from './person/Person'
import { Counter1 } from './ref/Counter1'
import User from './user/user'
import { FruitContext } from './context/FruitContext'
import { Fruit } from './context/Fruit'
import { MyCounter1 } from './CustomHook/MyCounter1'
import { TestToggle } from './CustomHook/TestToggle'

function App() {
  return (
    <div className='container'>
      {/* <h1>hello World...</h1>
      <User></User> */}
      {/* <Employee></Employee> */}
      {/* <Counter></Counter> */}

      {/* <MyBook country="india" publication=""></MyBook> */}
      {/* <MyCounter></MyCounter> */}
      {/* <Person></Person> */}
      {/* <Address country="india"></Address> */}
      {/* <CustomerForm></CustomerForm> */}
      {/* <UserForm></UserForm> */}
      {/* <Counter1></Counter1> */}
      {/* <Student></Student> */}
      {/* <AddStudent></AddStudent> */}
      {/* <StudentSearch></StudentSearch> */}
      {/* <AllStudentData></AllStudentData> */}
      {/* <AddStudentData></AddStudentData> */}
      {/* <SearchStudent></SearchStudent> */}

      {/* on terminal npm install react-router */}
      <nav className='nav navbar-dark bg-light'>
        <NavLink to='/add'>
          Add Student
        </NavLink>
        <NavLink to='/search' className="ms-2">
          Search Student
        </NavLink>
        <NavLink to='/all' className="ms-2">
          All Student
        </NavLink>
        <NavLink to='/cform' className="ms-2">
          Customer Form
        </NavLink>

        <NavLink to='/cform1' className="ms-2">
          Customer Form
        </NavLink>

        <NavLink to='/cform1' className="ms-2">
          Customer Form
        </NavLink>

        <NavLink to='/fruit' className="ms-2">
          MyFruit
        </NavLink>

        <NavLink to='/count' className="ms-2">
          MyCounter
        </NavLink>

        <NavLink to='/toggle' className="ms-2">
          Toggle
        </NavLink>
      </nav>

      <Routes>
        <Route path='/toggle'
          element={<TestToggle></TestToggle>}>
        </Route>
        <Route path='/count'
          element={<MyCounter1></MyCounter1>}>
        </Route>

        <Route path='/fruit' element=
          {<FruitContext.Provider value="orange">
            <Fruit></Fruit>
          </FruitContext.Provider>}>
        </Route>

        <Route path='/' element={<AllStudentData></AllStudentData>}>
        </Route>
        <Route path='/add' element={<AddStudentData></AddStudentData>}>
        </Route>
        <Route path='/all' element={<AllStudentData></AllStudentData>}>
        </Route>
        <Route path='/search' element={<SearchStudent></SearchStudent>}>
        </Route>
        <Route path='/cform/:cid' element={<CustomerForm></CustomerForm>}>
        </Route>

        <Route path='/cform1' element={<CustomerForm></CustomerForm>}>
        </Route>


      </Routes>
    </div>
  )
}

export default App
