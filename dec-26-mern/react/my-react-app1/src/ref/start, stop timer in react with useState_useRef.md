# start, stop timer in react with useRef

In React, you can create a Start and Stop Timer using useState, useRef, and JavaScript's setInterval() and clearInterval().

The main use of useRef here is to store the interval ID so that you can stop the timer whenever needed.

1. Start and Stop Timer using useRef

jsx

```
import React, { useState, useRef } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const timerRef = useRef(null);

  // Start Timer
  const startTimer = () => {
    if (timerRef.current !== null) return;

    timerRef.current = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  };

  // Stop Timer
  const stopTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };

  // Reset Timer
  const resetTimer = () => {
    stopTimer();
    setSeconds(0);
  };

  return (
    <div>
      <h1>Timer: {seconds} seconds</h1>

      <button onClick={startTimer}>Start</button>
      <button onClick={stopTimer}>Stop</button>
      <button onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default Timer;

```

2. How does it work?

Step 1: Create a ref

jsx

const timerRef = useRef(null);

Stores the interval ID without triggering a re-render.

Step 2: Start the timer

jsx

timerRef.current = setInterval(() => {
  setSeconds(prev => prev + 1);
}, 1000);

- Executes the callback every 1 second.
- Increases seconds by 1.
- Stores the interval ID in timerRef.current.

Step 3: Prevent multiple timers

jsx

if (timerRef.current !== null) return;

Prevents starting multiple intervals when the Start button is clicked repeatedly.

Step 4: Stop the timer

jsx

clearInterval(timerRef.current);
timerRef.current = null;

Stops the interval and resets the ref.

4. Important React interview concepts

Concept | Purpose
|---|---|
useState | Stores seconds and updates UI
useRef | Stores interval ID
setInterval | Runs code repeatedly
clearInterval | Stops the interval
prev => prev + 1 | Updates state using previous value

Important: Always clear an interval when it is no longer needed. Otherwise, you may get memory leaks or unexpected timer behavior.

Interview question: Why do we use useRef instead of useState to store the interval ID?

Answer: Because changing the interval ID does not need to update the UI, so useRef is more suitable.


---
# start, stop timer in react with useState

You can create a Start, Stop, and Reset Timer using only useState in React.

We will use:

- useState to store seconds.
- useState to track whether the timer is running.
- useEffect to manage the interval and clean it up.

1. Complete React code

jsx
```

import React, { useState, useEffect } from "react";

function Timer() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval;

    if (isRunning) {
      interval = setInterval(() => {
        setSeconds(prev => prev + 1);
      }, 1000);
    }

    return () => clearInterval(interval);

  }, [isRunning]);

  const startTimer = () => {
    setIsRunning(true);
  };

  const stopTimer = () => {
    setIsRunning(false);
  };

  const resetTimer = () => {
    setIsRunning(false);
    setSeconds(0);
  };

  return (
    <div>
      <h1>Timer: {seconds} seconds</h1>

      <button onClick={startTimer}>Start</button>

      <button onClick={stopTimer}>Stop</button>

      <button onClick={resetTimer}>Reset</button>
    </div>
  );
}

export default Timer;
```

2. How does it work?

Step 1: Create state variables

jsx

const [seconds, setSeconds] = useState(0);
const [isRunning, setIsRunning] = useState(false);

- seconds: Stores the timer value.
- isRunning: Checks whether the timer is running or stopped.

Step 2: Use useEffect

jsx

useEffect(() => {
  let interval;

  if (isRunning) {
    interval = setInterval(() => {
      setSeconds(prev => prev + 1);
    }, 1000);
  }

  return () => clearInterval(interval);

}, [isRunning]);

- When isRunning becomes true, the timer starts.
- Every second, seconds increases by 1.
- When isRunning becomes false, cleanup stops the interval.
- The cleanup also prevents multiple intervals from running when the effect is restarted.

Step 3: Start button

jsx

const startTimer = () => {
  setIsRunning(true);
};

Changes isRunning to true, which starts the interval.

Step 4: Stop button

jsx

const stopTimer = () => {
  setIsRunning(false);
};

Changes isRunning to false, which stops the interval but preserves the current seconds.

Step 5: Reset button

jsx

const resetTimer = () => {
  setIsRunning(false);
  setSeconds(0);
};

Stops the timer and resets seconds to zero.

3. Live demo

00:00

StoppedStart

Stop

Reset

4. Interview question

Q: Can we create a timer using only useState without useEffect?

Technically, you can use event handlers and recursive timeouts, but useEffect is the recommended approach for managing an interval's lifecycle and cleanup.

Remember:

- useState manages the timer data.
- useEffect manages the timer interval.
- clearInterval cleans up the timer.
---

React useRef Hook

useRef is a React Hook that lets you store a value that persists between renders without causing a re-render when the value changes.

It is commonly used for:

1. Accessing DOM elements.
2. Storing mutable values.
3. Managing timers and intervals.
4. Keeping previous values.
5. Storing values without triggering re-renders.

1. Basic syntax

jsx

import { useRef } from "react";

const ref = useRef(initialValue);

- useRef() returns an object.
- The object has a .current property.
- You can read or modify ref.current.
- Changing .current does not trigger a component re-render.

2. Accessing DOM elements

One of the most common uses of useRef is accessing DOM elements directly.

jsx
```
import { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Enter name" />

      <button onClick={handleClick}>
        Focus Input
      </button>
    </div>
  );
}

export default App;
```
How it works:

1. useRef(null) creates a reference.
2. ref={inputRef} connects the reference to the input element.
3. inputRef.current gives access to the actual DOM element.
4. .focus() focuses the input when the button is clicked.

3. useRef vs useState

This is an important interview question.

Feature | useRef | useState
Stores values | Yes | Yes
Persists between renders | Yes | Yes
Triggers re-render | No | Yes
Access value | .current | Directly
Common use | DOM and mutable values | UI updates

Example: useRef

jsx
```
import { useRef } from "react";

function App() {
  const count = useRef(0);

  const increment = () => {
    count.current++;
    console.log(count.current);
  };

  return (
    <button onClick={increment}>
      Increment
    </button>
  );
}
```
The count increases, but React does not re-render the component.

Example: useState

jsx
```
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Count: {count}
    </button>
  );
}
```
Here, React re-renders the component whenever the count changes.

4. Storing previous values

You can use useRef to remember a previous value.

jsx
```
import { useEffect, useRef, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const previousCount = useRef();

  useEffect(() => {
    previousCount.current = count;
  }, [count]);

  return (
    <div>
      <h2>Current: {count}</h2>
      <h2>Previous: {previousCount.current}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```
5. Important interview questions

Q1. Does changing ref.current cause a re-render?

No. Updating ref.current does not trigger a re-render.

Q2. Does useRef preserve its value between renders?

Yes. The same ref object is maintained across renders of the component.

Q3. Can we use useRef without DOM elements?

Yes. It can store any mutable value, such as counters, timer IDs, and previous values.

Q4. What is the difference between createRef and useRef?

- createRef() creates a new ref object each time it is called.
- useRef() maintains the same ref object across component renders.

Test your understanding

1. Does changing ref.current trigger a re-render?

Yes, always

No

Only in useEffect

2. What property gives access to the stored value?

value

state

current

3. Which hook is better when a value change must update the UI?

useRef

useState

useMemo

 Submit answers
