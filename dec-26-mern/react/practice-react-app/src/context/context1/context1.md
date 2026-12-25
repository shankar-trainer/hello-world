useContext in React allows you to share data between components without passing props manually through every level (called prop drilling).

Example: React useContext

1. Create a Context

jsx

import { createContext } from "react";

export const UserContext = createContext();

2. Create a Provider
  in App.jsx
jsx

import { UserContext } from "./UserContext";

function App() {
  const user = {
    name: "John",
    age: 25
  };

  return (
    <UserContext.Provider value={user}>
      <Profile />
    </UserContext.Provider>
  );
}

export default App;

3. Access Context using useContext

jsx

import { useContext } from "react";
import { UserContext } from "./UserContext";

function Profile() {
  const user = useContext(UserContext);

  return (
    <div>
      <h1>Name: {user.name}</h1>
      <h2>Age: {user.age}</h2>
    </div>
  );
}

export default Profile;

How it works

App (Provider)

Shares user data

Profile Component

Reads data using useContext()

Output

John

Age: 25

Important points

- createContext() creates a context.
- Context.Provider makes data available to child components.
- useContext() reads the context value.
- When the provider's value changes, components consuming that context can re-render.

In simple words: useContext lets you access shared data from any nested component without passing props at every level.