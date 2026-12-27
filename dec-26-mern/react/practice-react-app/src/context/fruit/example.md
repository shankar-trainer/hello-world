Let's understand useContext with a very simple example: Sharing a fruit name between components. 🍎

Step 1: Create Context

FruitContext.jsx

  import { createContext } from "react";

  const FruitContext = createContext();

  export default FruitContext;

Step 2: Share fruit name from App

App.jsx

  import FruitContext from "./FruitContext";
  import Child from "./Child";

  function App() {
    return (
      <FruitContext.Provider value="Apple">
        <Child />
      </FruitContext.Provider>
    );
  }

export default App;

Here, we are sharing "Apple" with child components.

Step 3: Receive fruit name using useContext

Child.jsx

import { useContext } from "react";
import FruitContext from "./FruitContext";

function Child() {
  const fruit = useContext(FruitContext);

  return <h1>My Favourite Fruit is {fruit}</h1>;
}

export default Child;

Output

BROWSER OUTPUT

My Favourite Fruit is Apple 🍎

How it works

1. createContext() – Creates a context.
2. Provider – Shares the fruit name (Apple).
3. useContext() – Receives the fruit name in Child.

Important: Even if you have many components between App and Child, you don't need to pass the fruit name through props. Child can directly access it using useContext().


---

In React, Parent and Child components are components where one component renders another component.

Let's understand with a simple example.

1. Parent component

App.js

jsx

function App() {
  return (
    <div>
      <h1>I am Parent</h1>
      <Child />
    </div>
  );
}

export default App;

2. Child component

Child.js

jsx

function Child() {
  return (
    <h2>I am Child</h2>
  );
}

export default Child;

Output

Parent Component (App)

I am Parent

Child Component

I am Child

3. How to pass data from Parent to Child (Props)

Parent (App.js)

jsx

function App() {
  return <Child fruit="Apple" />;
}

Child (Child.js)

jsx

function Child(props) {
  return <h1>Fruit: {props.fruit}</h1>;
}

Output: Fruit: Apple 🍎

4. Remember

Concept | Meaning
Parent | Component that renders another component
Child | Component rendered inside another component
Props | Pass data from parent to child
useContext | Share data without passing props through every level

Simple rule: Parent → Child = Props. For sharing data across many component levels, you can use useContext.