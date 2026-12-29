import { useState } from "react"

export const useToggle=(val=false)=>{

    const[value,setValue]=useState(val)

    const toggle=()=>{
      setValue(p=>!p)   
    }
    
    return[value,toggle]
}