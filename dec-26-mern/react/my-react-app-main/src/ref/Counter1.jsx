import { useRef, useState } from "react"

export const Counter1 = () => {
    const [c, increment] = useState(1)
    const c1 = useRef(10)
    const c1_ref = useRef(null)

    return (
        <div className="container border border-primary w-50 p-5 m-5">
            <div className="row">
                <p>useState</p>
                <label className="col">Count is {c}</label>
                <button className="btn btn-primary col-md-3" onClick={
                    () => {
                        increment(c + 1)
                    }
                }>increment</button>
            </div>

            <hr></hr>
            <p>useRef</p>
            <div className="row mt-5">
                <label className="col" ref={c1_ref}>Count is {c1.current}</label>
                <button type="button" className="col-md-3 btn btn-secondary" onClick={
                    () => {
                  c1.current-=1
                  c1_ref.current.innerText="Count is "+c1.current
                    }
                }>decrement</button>
            </div>

        </div>
    )
}