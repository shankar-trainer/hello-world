import { useRef } from "react"

export const RefCounter=()=>{
    const refcount=useRef(0)

    return(
        <>
        <p>{refcount.current}</p>
        <button onClick={()=>{
            // refcount.current++;
            refcount.current+=1;
        }}>
           increase  ref count{refcount.current}
        </button>
        </>
    )
}