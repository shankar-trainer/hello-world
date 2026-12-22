# Custom Hooks 
Custom Hooks in React are reusable JavaScript functions that let you extract and share component logic between multiple components.

They are functions whose names start with use, such as useFetch, useAuth, or useLocalStorage.

1. Why use custom hooks?

- Reuse logic across components.
- Keep components clean and readable.
- Avoid repeating state and effect logic.
- Make code easier to maintain and test.

2. Basic example

Suppose multiple components need to track a counter.
Custom Hook: useCounter.js

jsx
```
import { useState } from "react";

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = () => setCount(count + 1);
  const decrement = () => setCount(count - 1);
  const reset = () => setCount(initialValue);

  return { count, increment, decrement, reset };
}

export default useCounter;
```
Using the custom hook in a component:

jsx
```
import useCounter from "./useCounter";

function Counter() {
  const { count, increment, decrement, reset } = useCounter(10);

  return (
    <div>
      <h2>Count: {count}</h2>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;
```

3. Common custom hooks

Custom Hook | Purpose
|---|---|
useFetch() | Fetch API data
useLocalStorage() | Manage local storage
useDebounce() | Delay frequent updates
useWindowSize() | Track window dimensions
useToggle() | Toggle true/false
useForm() | Manage form state
useAuth() | Manage authentication state

4. Example: useToggle

jsx

import { useState } from "react";

function useToggle(initialValue = false) {
  const [value, setValue] = useState(initialValue);

  const toggle = () => {
    setValue(prev => !prev);
  };

  return [value, toggle];
}

export default useToggle;

Usage:

jsx

function App() {
  const [isVisible, toggleVisibility] = useToggle(false);

  return (
    <>
      <button onClick={toggleVisibility}>
        Toggle
      </button>

      {isVisible && <h2>Hello React!</h2>}
    </>
  );
}

5. Rules of custom hooks

1. Always start the hook name with use.
2. Call hooks only at the top level.
3. Call hooks only inside React components or other custom hooks.
4. Don't call hooks inside loops, conditions, or nested functions.
5. Each custom hook call has its own independent state (unless it explicitly shares state through an external store or context).

6. Important interview question

Q: What is the difference between a custom hook and a normal JavaScript function?

- A normal JavaScript function cannot directly use React hooks.
- A custom hook can use React hooks such as useState, useEffect, and useContext.
- Custom hooks help reuse stateful React logic between components.

In simple words: A custom hook is a reusable function that extracts React component logic so that multiple components can use the same functionality without duplicating code.