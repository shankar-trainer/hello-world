In React, dependencies in useEffect tell React when to execute the effect again.

Dependencies are written inside the dependency array [].

1. No dependency array

jsx

useEffect(() => {
  console.log("Hello");
});

- Runs after every render.
- Runs whenever the component re-renders.

2. Empty dependency array []

jsx

useEffect(() => {
  console.log("Hello");
}, []);

- Runs after the component mounts.
- Does not rerun on normal state or prop updates.
- In development Strict Mode, React may run it twice to check your effect.

3. Single dependency [count]

jsx

const [count, setCount] = useState(0);

useEffect(() => {
  console.log("Count changed:", count);
}, [count]);

- Runs after the initial mount.
- Runs again whenever count changes.
- Does not rerun when unrelated state changes.

4. Multiple dependencies [count, name]

jsx

useEffect(() => {
  console.log(count, name);
}, [count, name]);

- Runs after initial mount.
- Runs whenever count OR name changes.
- If both change in one render, the effect runs once for that render.

5. How React checks dependencies

React compares the previous dependency values with the new values using Object.is().

Example:

jsx

useEffect(() => {
  console.log("Effect executed");
}, [count]);

If:

- Previous count = 5
- New count = 6

Effect runs again.

If:

- Previous count = 5
- New count = 5

Effect doesn't run again.

Quick revision

Dependency | Execution
No [] | Every render
[] | Initial mount
[a] | When a changes
[a, b] | When a or b changes

Test your understanding

Q1. What happens when useEffect has an empty dependency array []?

Runs after every render

Runs after initial mount

Runs only when state changes

Q2. What happens with [count]?

Runs when count changes

Runs after every render

Never runs

Q3. What happens when count and name are in [count, name]?

Only count is tracked

Only name is tracked

Both are tracked

0/3 answered

 Reset quiz

Important interview point: Every reactive value (props, state, or variables/functions declared inside the component) used by an effect should generally be included in its dependency array.



In React, useEffect() is a Hook used to handle side effects in functional components.

Side effects include:

- Fetching API data.
- Setting timers.
- Adding event listeners.
- Updating the document title.
- Running code when a component mounts or updates.

1. Basic syntax

jsx

import { useEffect } from "react";

useEffect(() => {
  // Side effect code

  return () => {
    // Cleanup code (optional)
  };
}, [dependencies]);

2. Three ways to use useEffect

A. Without dependency array

Runs after every render.

jsx

useEffect(() => {
  console.log("Component rendered");
});

B. Empty dependency array []

Runs after the component mounts (and may run an extra time in development Strict Mode).

jsx

useEffect(() => {
  console.log("Component mounted");
}, []);

C. With dependency array

Runs when the specified dependency changes.

jsx

const [count, setCount] = useState(0);

useEffect(() => {
  console.log("Count changed:", count);
}, [count]);

3. Real-world example: API fetching

jsx

import { useState, useEffect } from "react";

function App() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => setUsers(data));
  }, []);

  return (
    <div>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default App;

4. Cleanup function

Used to clean up timers, event listeners, subscriptions, etc.

jsx

useEffect(() => {
  const timer = setInterval(() => {
    console.log("Hello");
  }, 1000);

  return () => {
    clearInterval(timer);
  };
}, []);

5. Quick revision

Dependency | When does useEffect run?
No dependency array | After every render
[] | After mount
[count] | After mount and when count changes
[count, name] | When count or name changes

Interview tip: useEffect is mainly used to synchronize a React component with external systems.

Would you like me to explain useEffect with real-life examples and common React interview questions?