import axios from "axios"
import { useEffect, useState } from "react"

export const StudentGetAll=()=>{
const [users,setUsers]=useState([])

   useEffect(()=>{

    const getUsers=async()=>{
     const response= await axios.get("http://localhost:3000/students")
       setUsers(response.data)
       }
   getUsers();
//    },[]) 
   },[users]) 


   return(

    <div>
        <p>{JSON.stringify(users)}</p>
        <hr></hr>
           {
           users.map((u)=>
            <div>
                  <p>{u.roll}-- {u.name} -- {u.subject}</p>
                  </div>
           )
        }

    </div>
   )
}