import { useState } from "react"

export const Form1=()=>{
    const [user,setUser]=useState({
        "name":"",
        "email":"",
        "pass":""
    })
  const [error,setError] =useState({})


return(
    <>
     <h1>Form validation</h1>
     
    </>
)

}