import { CustomCounter } from "./CustomCounter"

export const Counter=()=>{
  const {count,increment,decrement,reset}= CustomCounter(10)

  return (
    <>
    count is  {count}
    <p></p>
    <button onClick={increment}>increment</button>
    <button onClick={decrement}>decrement</button>
    <button onClick={reset}>reset</button>
    </>
  )
}