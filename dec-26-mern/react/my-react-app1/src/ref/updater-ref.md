# React State Updater Function

	In React, an updater function updates state based on its previous value.

	1. Normal state update

	jsx

	const [count, setCount] = useState(0);

	const increment = () => {
	  setCount(count + 1);
	};

	2. Functional state updater

	jsx

	const [count, setCount] = useState(0);

	const increment = () => {
	  setCount(prevCount => prevCount + 1);
	};

	Here:

	- prevCount represents the previous state.
	- prevCount + 1 calculates the new state.
	- setCount() schedules the state update.

	3. Why use an updater function?

	Consider this example:

	jsx

	const increment = () => {
	  setCount(count + 1);
	  setCount(count + 1);
	  setCount(count + 1);
	};

	You might expect the count to increase by 3, but it only increases by 1.

	Why? All three updates use the same captured count value.

	Using a functional updater:

	jsx

	const increment = () => {
	  setCount(prev => prev + 1);
	  setCount(prev => prev + 1);
	  setCount(prev => prev + 1);
	};

	Now the count increases by 3 because React processes each updater using the result of the previous one.

	4. Updater function syntax

	jsx

	setState(previousState => {
	  return newState;
	});

	5. Quick comparison

	Normal update | Functional updater
	setCount(count + 1) | setCount(prev => prev + 1)
	Uses captured state | Uses pending previous state
	Can cause stale-state issues | Safer for dependent updates

	Interview tipUse functional state updates whenever the next state depends on the previous state.


	In React, a count updater is used to increase or decrease a counter using the useState hook.

	React count updater example

	jsx

	import { useState } from "react";

	function Counter() {
	  const [count, setCount] = useState(0);

	  const increment = () => {
		setCount(prevCount => prevCount + 1);
	  };

	  const decrement = () => {
		setCount(prevCount => prevCount - 1);
	  };

	  const reset = () => {
		setCount(0);
	  };

	  return (
		<div>
		  <h1>Count: {count}</h1>

		  <button onClick={increment}>Increment +</button>
		  <button onClick={decrement}>Decrement -</button>
		  <button onClick={reset}>Reset</button>
		</div>
	  );
	}

	export default Counter;

	Why use prevCount => prevCount + 1?

	React recommends the functional updater when the new state depends on the previous state.

	jsx

	setCount(prevCount => prevCount + 1);

	Instead of:

	jsx

	setCount(count + 1);

	Important: Functional updates help avoid stale state and correctly handle multiple state updates queued together.

	Example: Increment count by 3

	jsx

	setCount(prev => prev + 3);

	This is called the functional state updater pattern in React.



# In React, you can create a count updater using useRef instead of useState.

Counter using useRef

jsx
```
import { useRef } from "react";

function Counter() {
  const count = useRef(0);

  const increment = () => {
    count.current += 1;
    console.log(count.current);
  };

  const decrement = () => {
    count.current -= 1;
    console.log(count.current);
  };

  const reset = () => {
    count.current = 0;
    console.log(count.current);
  };

  return (
    <div>
      <h1>Count: {count.current}</h1>

      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>Decrement</button>
      <button onClick={reset}>Reset</button>
    </div>
  );
}

export default Counter;
```
### Important difference: useState vs useRef

| useState | useRef |
|---|---|
| Updates trigger re-render | Updates don't trigger re-render |
| Used for UI state | Used for mutable values |
| Access value directly | Access value using `.current` |Remember

table

|col1|col2|
|---|---|
|col1|col2|
|col1|col2|
```
table syntax in md 
---
|col1|col2|
|---|---|
|col1|col2|
|col1|col2|

```

jsx

const count = useRef(0);

count.current++; // Update count
console.log(count.current); // Read count

Important: In this example, the displayed count won't automatically update because changing ref.current doesn't trigger a re-render.

Use useState if you want the count to update on the screen. Use useRef if you only need to store and update the value without re-rendering.


In React, useState and useRef both store values, but they behave differently when updated.

1. Updating with useState
```
jsx

import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  const updateCount = () => {
    setCount(prev => prev + 1);
  };

  return (
    <>
      <h1>{count}</h1>
      <button onClick={updateCount}>Update</button>
    </>
  );
}

export default App;

```
- setCount() updates the state.
- React triggers a re-render.
- Updated count appears on the screen.


2. Updating with useRef

jsx
```
import { useRef } from "react";

function App() {
  const count = useRef(0);

  const updateCount = () => {
    count.current += 1;
    console.log(count.current);
  };

  return (
    <>
      <h1>{count.current}</h1>
      <button onClick={updateCount}>Update</button>
    </>
  );
}

export default App;
```
- count.current updates the stored value.
- React does not trigger a re-render.
- Updated count does not automatically appear on the screen.

3. Main differences

Feature | useState | useRef
Stores value | Yes | Yes
Updates value | setCount() | count.current
Re-render | Yes | No
Persists between renders | Yes | Yes
Used for | UI updates | DOM access, timers, mutable values

4. Can we use both together?

Yes!

jsx

```
import { useState, useRef } from "react";

function App() {
  const [count, setCount] = useState(0);
  const countRef = useRef(0);

  const updateCount = () => {
    countRef.current += 1;
    setCount(countRef.current);
  };

  return (
    <>
      <h1>Count: {count}</h1>
      <button onClick={updateCount}>Update</button>
    </>
  );
}

```
Here:

- countRef.current stores the mutable value.
- setCount() triggers the UI update.

Interview tipRemember this simple rule:

- useState → When changing a value should update the UI.
- useRef → When changing a value should NOT update the UI.




