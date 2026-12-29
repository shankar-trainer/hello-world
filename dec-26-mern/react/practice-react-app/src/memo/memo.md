What is React.memo()?

React.memo() is a Higher-Order Component (HOC) in React that is used to optimize performance by preventing unnecessary re-rendering of functional components.

It memoizes a component and skips re-rendering when its props have not changed (using shallow comparison by default).

1. Without React.memo()

Consider two components: App and Child.

jsx

import React, { useState } from "react";

function Child({ name }) {
  console.log("Child rendered");

  return <h2>Hello {name}</h2>;
}

function App() {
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

export default App;

Problem:

Whenever you click the Increment button:

- App component re-renders.
- Child component also re-renders.
- But the name prop has not changed.

This is an unnecessary re-render.

2. With React.memo()

Now wrap the Child component with React.memo().

jsx

import React, { useState, memo } from "react";

const Child = memo(function Child({ name }) {
  console.log("Child rendered");

  return <h2>Hello {name}</h2>;
});

function App() {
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

export default App;

Now the result:

- App re-renders when count changes.
- React compares the previous and new props of Child.
- Since name is still "John", Child does not re-render.

Performance optimized3. How React.memo() works

Parent component re-renders

React compares previous props with new props

Props same

Skip re-render

Props changed

Re-render component

4. React.memo() with custom comparison

You can also provide your own comparison function.

jsx

const Child = React.memo(
  function Child({ name, age }) {
    return (
      <h2>{name} - {age}</h2>
    );
  },

  (prevProps, nextProps) => {
    return (
      prevProps.name === nextProps.name &&
      prevProps.age === nextProps.age
    );
  }
);

- Return true: Skip re-rendering.
- Return false: Re-render the component.

5. React.memo() vs useMemo() vs useCallback()

Feature | Purpose
React.memo() | Memoizes a component
useMemo() | Memoizes a calculated value
useCallback() | Memoizes a function reference

6. Important interview points

1. React.memo() is used with functional components.
2. It performs shallow comparison of props by default.
3. If props change, the component re-renders.
4. If state or consumed context inside the component changes, it can still re-render.
5. It is a performance optimization, not a guarantee that React will never re-render the component.
6. New object and function references can cause re-rendering even when their contents or behavior are equivalent.

Common interview question

Q: If we use React.memo() and update the parent component's state, will the child component re-render?

Answer: Not necessarily. If the child's props remain unchanged according to React's comparison, React can skip rendering the child.

Remember: React.memo() optimizes component rendering, whereas useMemo() optimizes calculations and useCallback() optimizes function references.


---
No, React.memo() and useCallback() are not the same, but both help optimize performance in React by avoiding unnecessary work.

Let's understand with a simple example.

1. React.memo()

React.memo() memoizes an entire component.

It prevents a child component from re-rendering when its props have not changed.

jsx

import React, { useState, memo } from "react";

const Child = memo(({ name }) => {
  console.log("Child rendered");

  return <h2>Hello {name}</h2>;
});

function App() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increment {count}
      </button>

      <Child name="John" />
    </>
  );
}

export default App;

Here, Child will not re-render just because the parent's count changes, since its props remain unchanged.

2. useCallback()

useCallback() memoizes a function reference.

It prevents a function from getting a new reference on every parent render when its dependencies haven't changed.

jsx

import React, { useState, useCallback, memo } from "react";

const Child = memo(({ handleClick }) => {
  console.log("Child rendered");

  return (
    <button onClick={handleClick}>
      Click Child
    </button>
  );
});

function App() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Child button clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount(count + 1)}>
        Increment {count}
      </button>

      <Child handleClick={handleClick} />
    </>
  );
}

export default App;

Here:

- useCallback() keeps the function reference stable.
- React.memo() checks whether the child's props changed.
- Since the function reference remains the same, Child can skip unnecessary re-rendering.

3. Main difference

React.memo() | useCallback()
Higher-order component | React Hook
Memoizes a component | Memoizes a function
Prevents unnecessary component renders | Prevents unnecessary function reference changes
Used outside component definition | Used inside a component
Compares props | Compares dependencies

4. Understand with a simple analogy

- React.memo(): Don't repeat the work of the entire employee if their task hasn't changed.
- useCallback(): Keep the same instruction document instead of creating a new one every time.

How they work together

Parent component

useCallback()

Maintains the function reference

React.memo()

Checks child props and can skip rendering

5. Interview question

Q: Can we use useCallback() without React.memo()?

Yes. useCallback() can be used independently, for example when passing a function to another Hook that depends on its reference.

Q: Can React.memo() work without useCallback()?

Yes. It works perfectly with primitive props such as strings and numbers. However, when passing newly created functions or objects as props, memoization may not prevent re-rendering.

Remember this one line:

- React.memo() = Memoize component.
- useCallback() = Memoize function.
- useMemo() = Memoize value.