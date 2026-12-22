import { useState } from "react"

export const SetState_Start_stop_timer=()=>{

    const [start_timer,startTimer]=useState(1)
    const [timer_id,setTimerId]=useState(null)

    return(
        <>
         Timer is {start_timer}
         <button onClick={
            ()=>{
                if (timer_id !== null) return

             const id=   setInterval(() => {
                    startTimer(p=>p+1)
                }, 1000);
              setTimerId(id)
            }
         } style={{"marginLeft":"10pt"}}>start timer</button>
        
         <button onClick={
            ()=>{
             clearInterval(timer_id)
             setTimerId(null)
         }} style={{"marginLeft":"10pt"}}>stop timer</button>
        </>

    )
}