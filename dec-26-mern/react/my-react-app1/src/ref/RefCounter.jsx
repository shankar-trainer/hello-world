import { useRef } from "react"

export const RefCounter=()=>{
    const refcount=useRef(0)
    const ref_count = useRef(null)

    return(
        <>
        <p ref={ref_count}>{refcount.current}</p>
        <button onClick={()=>{
            // refcount.current++; // this will not increase 
            refcount.current+=1;
            ref_count.current.innerText = "Count is " + refcount.current
        }} ref={ref_count}>
           increase  ref count  {refcount.current}
        </button>
        </>
    )
}