import { useRef } from "react"

export const Timer2 = () => {
    const timer1 = useRef(1)
    const timer2 = useRef(null)
    const timer3 = useRef(null)

    return (
        <>
            <h1>Timer example</h1>
            <p ref={timer2}>
                Timer {timer1.current}
            </p>
            
            <p ref={timer3}>
                Timer {timer1.current}
            </p>

            <button onClick={
                () => {
                    setInterval(() => {
                        timer1.current+=1
                        timer2.current.innerText = "Timer " + timer1.current
                        timer3.current.textContent = "Timer " + timer1.current
                    }, 1000);
                }
            }>
                click
            </button>
        </>)
}