import { useState } from "react";
import Child from "./Child";

function MemoApp() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h1>Count: {count}</h1>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>

      <Child name="John" />
    </>
  );
}

export default MemoApp;
