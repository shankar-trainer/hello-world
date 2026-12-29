import { useState } from "react"

export const useCounter = (i = 1) => {
    const [count, setCount] = useState(i)

    const increment = () => setCount(count+1)
    const decrement = () => setCount(count-1)
    const reset = () => setCount(i)

    return {
        count,increment, decrement, reset
    }

}