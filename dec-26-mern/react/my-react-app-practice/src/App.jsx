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
import MyBook from './Book/MyBook'
// import Counter from './employee/Counter'
// import Counter1 from './hook/Counter1'

import Employee from './employee/Employee'
import User from './user/user'
import { User1 } from './hook/User1'
import { Form2 } from './hook/Form2'
import { RefCounter } from './ref/RefCounter'
import State_Ref from './ref/State_Ref'
import {SetState_Start_stop_timer } from './ref/SetState_Start_stop_timer'
import { Ref_Timer } from './ref/Ref_Timer'
import { Ref_Timer1 } from './ref/Ref_Timer1'
import { Ref_Timer2 } from './ref/Ref_Timer2'
import { Ref_Form1 } from './ref/Ref_Form1'
import {Counter} from './customhook/Counter'
import { Student } from './fetch/Student'
<<<<<<< HEAD
import { Form_Validate } from './ref/Form_Validate'
import { Form_Validate1 } from './ref/Form_Validate1'
=======
import DynamicForm from './dynamicform/DynamicForm'
import Parent from './statelift/Parent'
>>>>>>> 281b0eac4fada533db44339413a05593f343da90
 function App(){
  return(
    <div>
      {/* <h1>hello World...</h1>
      <User></User> */}
      {/* <Employee></Employee> */}
      {/* <Counter></Counter> */}
      
      {/* <MyBook country="india" publication=""></MyBook> */}
      {/* <Counter1></Counter1> */}
      {/* <User1></User1> */}
      {/* <Form2></Form2> */}
{/* <RefCounter></RefCounter> */}
{/* <State_Ref></State_Ref> */}
{/* <SetState_Start_stop_timer></SetState_Start_stop_timer> */}
{/* <Ref_Timer></Ref_Timer> */}
{/* <Ref_Timer1></Ref_Timer1> */}
{/* <Ref_Timer2></Ref_Timer2> */}
{/* <Ref_Form1></Ref_Form1> */}
{/* <Counter></Counter> */}
{/* <Student></Student> */}
<<<<<<< HEAD
{/* <Form_Validate></Form_Validate> */}
<Form_Validate1></Form_Validate1>
=======
{/* <DynamicForm></DynamicForm> */}
<Parent></Parent>
>>>>>>> 281b0eac4fada533db44339413a05593f343da90
    </div>
  )
 }

 export default App
