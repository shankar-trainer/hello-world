import { useRef } from "react"

export const Ref_Form1 = () => {
    const name = useRef(null)
    const ref_name1 = useRef(null)
    const count = useRef(1)
    const ref_count = useRef(null)
    return (
        <>
            <input placeholder="enter name" ref={name}>
            </input>
            <button type="button"
                onClick={
                    () => {
                        alert("name is " + name.current.value)
                        ref_name1.current.innerText = "name is " + name.current.value
                    }
                }
            > click</button>

            <p ref={ref_name1}>
                name is {name.current}
            </p>


            <p></p>
            <button type="button"
                onClick={
                    () => {
                        count.current += 1
                        ref_count.current.innerText = " count is " + count.current
                    }
                }
            > increment</button>
            <p ref={ref_count}>
                count is {count.current}
            </p>

        </>
    )
}