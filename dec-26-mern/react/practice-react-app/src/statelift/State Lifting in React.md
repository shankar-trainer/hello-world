State Lifting in React

Lifting state up in React means moving state from a child component to its closest common parent component so that multiple components can share and access the same data.

It helps keep data synchronized between components.

1. Without lifting state up

Suppose you have two child components, and both need to access the same value. If each child maintains its own state, their values won't automatically stay synchronized.

2. With lifting state up

Move the state into their common parent and pass the state and update function to children through props.

Example:

jsx
```
import React, { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Parent Component</h2>

      <ChildA count={count} />

      <ChildB
        count={count}
        setCount={setCount}
      />
    </div>
  );
}

function ChildA({ count }) {
  return <h3>Count: {count}</h3>;
}

function ChildB({ count, setCount }) {
  return (
    <button onClick={() => setCount(count + 1)}>
      Increase Count
    </button>
  );
}

export default Parent;
```
3. How does it work?

Parent Component

useState(0)

count = 0

Child A

Displays count

Child B

Updates count

Both children receive the same state from the parent.

1. Parent creates the state using useState.
2. Parent passes count to Child A and Child B.
3. Child B calls setCount() to update the state.
4. Parent re-renders with the updated value.
5. Both children receive the updated value.

4. Try it yourself

Interactive state lifting example

Parent state

0

Child A

0

Child B

0

 Increase

 Reset

5. When should you lift state up?

- When two or more components need the same data.
- When one component updates data that another component displays.
- When you want to keep multiple components synchronized.
- When you want a single source of truth for shared state.

Interview question

Q: What is the main benefit of lifting state up in React?

Answer: It allows multiple components to share and synchronize state by moving the state to their closest common parent and passing it down through props.

Remember: State flows down through props, while child components can communicate changes upward through callback functions.