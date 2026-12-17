import { useState } from "react";

function Counter1() {
    const [c, increment] = useState(0)
    const [time, timer] = useState(1)
    const increment10 = () => increment(c + 10)
    return (
        <div>
            <div className="container border border-primary p-5 w-25">
                Counter is {c}
                <p>Timer is {time}</p>
                <button type="button" className="btn btn-primary" onClick={() => increment(c + 1)}>increment</button>

                <button type="button" className="btn btn-primary mt-5" onClick={increment10}>incrementby10</button>
            </div>
            <div className="container border border-primary p-5 w-25">
            <button type="button" className="btn btn-primary mt-5" onClick={()=>
                setInterval(() => {
                    timer(prevTime => prevTime + 1);
                    clearInterval();

                }, 1000)
                
                }>start timer</button>

            </div>

        </div>
    )
}
export default Counter1;