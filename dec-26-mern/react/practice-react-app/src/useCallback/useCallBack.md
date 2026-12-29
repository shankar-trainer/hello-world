useCallback in React

useCallback is a React Hook that memorizes a function so that React can reuse the same function between renders unless its dependencies change.

1. Basic syntax

jsx

const memoizedFunction = useCallback(() => {
    // Your logic
}, [dependencies]);

2. Simple example

jsx


import React, { useState, useCallback } from "react";

export const CallbackExample = () => {
    const [count, setCount] = useState(0);

    const handleClick = useCallback(() => {
        console.log("Button clicked!");
    }, []);

    return (
        <div>
            <h1>Count: {count}</h1>

            <button onClick={() => setCount(count + 1)}>
                Increment
            </button>

            <button onClick={handleClick}>
                Click Me
            </button>
        </div>
    );
};


Here:

- useCallback remembers the handleClick function.
- [ ]means the function is reused across renders.
- The function is recreated when its dependencies change.

3. useCallback with dependencies

jsx

const [count, setCount] = useState(0);

const showCount = useCallback(() => {
    console.log(count);
}, [count]);

Whenever count changes, React creates a new showCount function.

4. Difference between useCallback and useMemo

useCallback | useMemo
Memorizes a function | Memorizes a calculated value
Returns a function | Returns a value
Used for function optimization | Used for calculation optimization

Remember:

jsx

useCallback(() => {
    // function
}, [dependencies]);

is conceptually similar to:

jsx

useMemo(() => {
    return () => {
        // function
    };
}, [dependencies]);

When should you use useCallback?

- When passing functions to memoized child components (React.memo).
- When a function is a dependency of another Hook, such as useEffect.
- When you want to preserve function identity between renders.

Important: useCallback does not prevent a component from re-rendering. It memoizes the function itself.