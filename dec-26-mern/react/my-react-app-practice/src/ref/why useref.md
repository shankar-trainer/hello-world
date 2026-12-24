In React, we have both useState and useRef, but they solve two different problems.

The main difference is:

- useState → Stores data that affects the UI and triggers a re-render when updated.
- useRef → Stores data that persists between renders but does not trigger a re-render when updated.

1. useState example

jsx

import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h1>{count}</h1>
      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}

When you click the button:

1. count gets updated.
2. React re-renders the component.
3. The updated count appears on the screen.

2. useRef example

jsx

import { useRef } from "react";

function Counter() {
  const count = useRef(0);

  const increment = () => {
    count.current++;
    console.log(count.current);
  };

  return (
    <div>
      <h1>{count.current}</h1>
      <button onClick={increment}>
        Increment
      </button>
    </div>
  );
}

When you click the button:

1. count.current gets updated.
2. React does NOT re-render.
3. The UI still displays the old value (0).

But the console displays the updated value.

3. Why do we need useRef?

There are three major use cases.

A. Accessing DOM elements

Suppose you want to automatically focus an input field.

jsx

import { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  const focusInput = () => {
    inputRef.current.focus();
  };

  return (
    <>
      <input ref={inputRef} />
      <button onClick={focusInput}>
        Focus Input
      </button>
    </>
  );
}

Here:

- useRef stores the reference to the actual DOM element.
- inputRef.current.focus() focuses the input.

You don't need useState for this.

B. Store values without re-rendering

For example, counting how many times a component renders:

jsx

import { useRef, useEffect } from "react";

function App() {
  const renderCount = useRef(0);

  useEffect(() => {
    renderCount.current++;
  });

  return <h1>Component rendered</h1>;
}

renderCount persists between renders without causing additional renders itself.

C. Store timer IDs

jsx

import { useRef } from "react";

function App() {
  const timerRef = useRef(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      console.log("Hello");
    }, 1000);
  };

  const stopTimer = () => {
    clearInterval(timerRef.current);
  };

  return (
    <>
      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
    </>
  );
}

We use useRef to remember the timer ID between renders.

4. useState vs useRef

Feature | useState | useRef
Stores values | Yes | Yes
Persists between renders | Yes | Yes
Triggers re-render | Yes | No
Access DOM elements | No (not directly) | Yes
Update value | Setter function | .current
Main purpose | UI data | DOM references and mutable values

5. Real-world example: When should I use which?

Imagine you're building a form.

- Username → useState because the UI needs to display the entered value.
- Password visibility → useState because the UI needs to change between hidden and visible.
- Input focus → useRef because you need to access the DOM element.
- Timer ID → useRef because you need to store it without re-rendering.

Remember this simple rule:

useState

If changing the value should update the UI, use useState.

useRef

If you need to remember a value without updating the UI, use useRef.

One important interview point: Both useState and useRef preserve their values between renders. The key difference is that updating state triggers a re-render, whereas updating ref.current does not.