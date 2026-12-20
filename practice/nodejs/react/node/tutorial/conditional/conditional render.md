In ReactJS, conditional rendering means displaying different UI elements based on a condition.

There are 4 common ways to do conditional rendering in React.

1. Using if-else

jsx

function App() {
  const isLoggedIn = true;

  if (isLoggedIn) {
    return <h1>Welcome User!</h1>;
  } else {
    return <h1>Please Login</h1>;
  }
}

export default App;

2. Using Ternary Operator (? :)

Best for simple conditions.

jsx

function App() {
  const isLoggedIn = true;

  return (
    <div>
      {isLoggedIn ? <h1>Welcome!</h1> : <h1>Please Login</h1>}
    </div>
  );
}

3. Using Logical AND (&&)

Use it when you want to show something only if the condition is true.

jsx

function App() {
  const isAdmin = true;

  return (
    <div>
      {isAdmin && <h1>Admin Dashboard</h1>}
    </div>
  );
}

4. Using Switch Case

Useful when you have multiple conditions.

jsx

function App() {
  const role = "admin";

  switch (role) {
    case "admin":
      return <h1>Admin Dashboard</h1>;

    case "user":
      return <h1>User Dashboard</h1>;

    case "guest":
      return <h1>Guest Dashboard</h1>;

    default:
      return <h1>Access Denied</h1>;
  }
}

export default App;

Quick comparison

Method | When to use
if-else | Complex conditions
Ternary ? : | True/false conditions
Logical && | Show only when true
Switch | Multiple conditions

Practical example: Login / Logout

jsx

import React, { useState } from "react";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  return (
    <div>
      {isLoggedIn ? (
        <>
          <h2>Welcome User!</h2>
          <button onClick={() => setIsLoggedIn(false)}>
            Logout
          </button>
        </>
      ) : (
        <>
          <h2>Please Login</h2>
          <button onClick={() => setIsLoggedIn(true)}>
            Login
          </button>
        </>
      )}
    </div>
  );
}

export default App;

Interview tip: Learn the difference between && and ? : because both are commonly used in React conditional rendering.

I can also teach you React conditional rendering with real-world examples and interview questions.