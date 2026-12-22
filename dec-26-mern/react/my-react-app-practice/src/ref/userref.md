useRef in React.js

useRef is a React Hook that lets you store a value that persists between renders without causing a component to re-render when the value changes.

It is commonly used for:

1. Accessing DOM elements.
2. Storing mutable values.
3. Keeping previous values.
4. Managing timers and intervals.

1. Basic syntax

	jsx

	import { useRef } from "react";

	const myRef = useRef(initialValue);

	A ref returns an object:

	js

	{
	  current: initialValue
	}

	You can access or update its value using .current.

2. Accessing DOM elements

One of the most common uses of useRef.

jsx
```
	import React, { useRef } from "react";

	function App() {
	  const inputRef = useRef(null);

	  const handleClick = () => {
		inputRef.current.focus();
	  };

	  return (
		<div>
		  <input ref={inputRef} placeholder="Enter your name" />

		  <button onClick={handleClick}>
			Focus Input
		  </button>
		</div>
	  );
	}

	export default App;

```

How it works:

- useRef(null) creates a ref.
- ref={inputRef} connects it to the input DOM element.
- inputRef.current accesses the actual input element.
- .focus() focuses the input.

3. useRef vs useState

This is an important interview question.

jsx
```
import React, { useRef, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const refCount = useRef(0);

  return (
    <div>
      <h3>State: {count}</h3>
      <button onClick={() => setCount(count + 1)}>
        Update State
      </button>

      <h3>Ref: {refCount.current}</h3>
      <button
        onClick={() => {
          refCount.current++;
          console.log(refCount.current);
        }}
      >
        Update Ref
      </button>
    </div>
  );
}
```


| Feature | useState | useRef |
|--- | --- | --- |
| Stores values | Yes | Yes
| Persists between renders | Yes | Yes |
| Triggers re-render | Yes | No |
| Access DOM | No (directly) | Yes |
| Mutable | Through setter | .current |

Important: Updating refCount.current does not update the UI automatically.

4. Storing previous values

jsx

```
import React, { useState, useRef, useEffect } from "react";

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

5. Storing timer IDs
```
jsx

import React, { useRef } from "react";

function App() {
  const timerRef = useRef(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      console.log("Timer running...");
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
```

In a real component, also clean up the interval when the component unmounts.

6. Important interview questions

1. What is useRef in React?
2. What is the difference between useRef and useState?
3. Does updating useRef cause a re-render?
4. Can we use useRef to access DOM elements?
5. What is the difference between createRef and useRef?
6. Can we store objects and arrays inside useRef?
7. How can we use useRef to store previous state?
8. Why should we avoid reading or writing refs during rendering?

Remember this simple rule:

- Use useState when changing a value should update the UI.
- Use useRef when you want to preserve a value between renders without triggering a re-render.



useRef in React.js

useRef is a React Hook that lets you store a value that persists between renders without causing a component to re-render when the value changes.

It is commonly used for:

1. Accessing DOM elements.
2. Storing mutable values.
3. Keeping previous values.
4. Managing timers and intervals.

1. Basic syntax

jsx

import { useRef } from "react";

const myRef = useRef(initialValue);

A ref returns an object:

js

{
  current: initialValue
}

You can access or update its value using .current.

2. Accessing DOM elements

One of the most common uses of useRef.

jsx
```
import React, { useRef } from "react";

function App() {
  const inputRef = useRef(null);

  const handleClick = () => {
    inputRef.current.focus();
  };

  return (
    <div>
      <input ref={inputRef} placeholder="Enter your name" />

      <button onClick={handleClick}>
        Focus Input
      </button>
    </div>
  );
}

export default App;
```

How it works:

- useRef(null) creates a ref.
- ref={inputRef} connects it to the input DOM element.
- inputRef.current accesses the actual input element.
- .focus() focuses the input.

3. useRef vs useState

This is an important interview question.

jsx
```
import React, { useRef, useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const refCount = useRef(0);

  return (
    <div>
      <h3>State: {count}</h3>
      <button onClick={() => setCount(count + 1)}>
        Update State
      </button>

      <h3>Ref: {refCount.current}</h3>
      <button
        onClick={() => {
          refCount.current++;
          console.log(refCount.current);
        }}
      >
        Update Ref
      </button>
    </div>
  );
}

|col1|col2|
|---|---|
|col1|col2|
|col1|col2|
```


|Feature | useState | useRef|
|---|---|---|
|Stores values | Yes | Yes|
|Persists between renders | Yes | Yes|
|Triggers re-render | Yes | No|
|Access DOM | No (directly) | Yes|
|Mutable | Through setter | .current|

Important: Updating refCount.current does not update the UI automatically.

4. Storing previous values

jsx

import React, { useState, useRef, useEffect } from "react";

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

5. Storing timer IDs

jsx

import React, { useRef } from "react";

function App() {
  const timerRef = useRef(null);

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      console.log("Timer running...");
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

In a real component, also clean up the interval when the component unmounts.

6. Important interview questions

1. What is useRef in React?
2. What is the difference between useRef and useState?
3. Does updating useRef cause a re-render?
4. Can we use useRef to access DOM elements?
5. What is the difference between createRef and useRef?
6. Can we store objects and arrays inside useRef?
7. How can we use useRef to store previous state?
8. Why should we avoid reading or writing refs during rendering?

Remember this simple rule:

- Use useState when changing a value should update the UI.
- Use useRef when you want to preserve a value between renders without triggering a re-render.