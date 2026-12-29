Code Segregation in React.js

Code segregation in React.js means dividing your application code into smaller, independent, and reusable modules instead of writing everything in a single file or component.

It makes your application:

- Easier to maintain.
- Easier to debug.
- More reusable.
- Easier to test.
- More scalable.

In React, code segregation is commonly achieved through component-based architecture, folder structure, custom hooks, services, and code splitting.

1. Component-based code segregation

Instead of writing the entire UI inside one component, divide it into smaller components.

Without code segregation

jsx

function App() {
  return (
    <div>
      <header>My Website</header>
      <nav>Home | About | Contact</nav>

      <h1>Welcome</h1>
      <p>This is my website.</p>

      <footer>Copyright 2026</footer>
    </div>
  );
}

With code segregation

Header.jsx

jsx

function Header() {
  return <header>My Website</header>;
}

export default Header;

Navbar.jsx

jsx

function Navbar() {
  return <nav>Home | About | Contact</nav>;
}

export default Navbar;

Footer.jsx

jsx

function Footer() {
  return <footer>Copyright 2026</footer>;
}

export default Footer;

App.jsx

jsx

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

function App() {
  return (
    <>
      <Header />
      <Navbar />
      <h1>Welcome</h1>
      <p>This is my website.</p>
      <Footer />
    </>
  );
}

export default App;

Now each component has its own responsibility.

2. Folder structure segregation

A good React project structure separates components, pages, services, hooks, and utilities.

src/

components/

Reusable UI components

pages/

Application pages

services/

API calls and backend logic

hooks/

Custom React hooks

utils/

Helper functions

assets/

Images, icons and fonts

App.jsx

Main application component

main.jsx

Application entry point

3. API logic segregation

Don't write API calls directly inside every component. Keep them in separate service files.

services/userService.js

jsx

const API_URL = "https://api.example.com/users";

export const getUsers = async () => {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
};

components/Users.jsx

jsx

import { useEffect, useState } from "react";
import { getUsers } from "../services/userService";

function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    getUsers()
      .then(setUsers)
      .catch(console.error);
  }, []);

  return (
    <div>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}

export default Users;

Benefits:

- API logic is reusable.
- Components remain clean.
- API changes can be managed separately.

4. Custom hooks segregation

If you have repeated state or business logic, extract it into custom hooks.

hooks/useCounter.js

jsx

import { useState } from "react";

function useCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount(prev => prev + 1);
  };

  const decrement = () => {
    setCount(prev => prev - 1);
  };

  return { count, increment, decrement };
}

export default useCounter;

Counter.jsx

jsx

import useCounter from "../hooks/useCounter";

function Counter() {
  const { count, increment, decrement } = useCounter();

  return (
    <div>
      <h2>{count}</h2>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}

export default Counter;

5. Code segregation vs code splitting vs lazy loading

These concepts are related but different.

Concept | Meaning
Code segregation | Organizing code into separate files and modules
Code splitting | Breaking JavaScript into smaller bundles
Lazy loading | Loading components or resources only when needed

For example:

- Code segregation: Separate Header.jsx and Footer.jsx.
- Code splitting: Create separate JavaScript chunks for different pages.
- Lazy loading: Download the Dashboard chunk only when the Dashboard is opened.

6. Recommended React architecture

For a medium-to-large React application, you can use a feature-based structure:

text

src/
│
├── components/
│   ├── Header.jsx
│   └── Button.jsx
│
├── features/
│   ├── auth/
│   │   ├── Login.jsx
│   │   ├── Register.jsx
│   │   ├── authService.js
│   │   └── authHooks.js
│   │
│   └── products/
│       ├── ProductList.jsx
│       ├── ProductDetails.jsx
│       └── productService.js
│
├── hooks/
├── services/
├── utils/
├── pages/
├── App.jsx
└── main.jsx

This approach keeps related files together and works well as the application grows.

Interview preparation

Q: Why is code segregation important in React?

Answer: Code segregation improves maintainability, reusability, readability, testing, and scalability by separating UI components, business logic, API calls, and utility functions.

Q: What are the different ways to segregate code in React?

1. Component-based architecture.
2. Folder-based architecture.
3. Custom hooks.
4. API service files.
5. Utility functions.
6. Feature-based architecture.
7. Context or state management separation.

My recommendation: Learn component segregation, custom hooks, API service separation, and feature-based architecture first. These are particularly important when working on real-world React applications.
