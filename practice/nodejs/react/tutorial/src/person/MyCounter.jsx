import { useState } from "react";

function MyCounter(){

const [c,increment]  =useState(1)// returns array
const [c1,decrement]  =useState(1)// returns array

    return(
        <div className="container bg-success p-5 m-5 w-50 border border-solid">
            <h2>This is counter app</h2>
            <p>Count is {c}</p>
            <div>
                <button type="button" className="btn btn-info" onClick={
                    ()=>increment(c+1)
                } >Increment</button>

<button type="button" className="btn btn-info ms-1" onClick={
                    ()=>increment(c-1)
                } >Decrement</button>
            </div>
            <div>
                <button type="button" className="btn btn-primary mt-1" onClick={()=>decrement(c1-1)}>
                    new count is {c1}</button>
            </div>
        </div>
    )

}
export default MyCounter;  //unnamed export