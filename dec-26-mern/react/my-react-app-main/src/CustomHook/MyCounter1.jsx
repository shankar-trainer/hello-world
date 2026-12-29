import { useCounter } from "./useCounter"

export const MyCounter1 = () => {
    const {count,increment, decrement, reset} = useCounter(100)

    return (
        <div>
            <div>Count is {count}</div>
            <button onClick={increment}>increment</button>
            <button onClick={decrement}>decrement</button>
            <button onClick={reset}>reset</button>
        </div>
    )
}