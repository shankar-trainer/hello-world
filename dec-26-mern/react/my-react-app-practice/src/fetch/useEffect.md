# **React useEffect with Fetch API Example**

In ReactJS, `useEffect()` is used to perform side effects such as fetching data from a REST API when a component loads.

## **1. What is useEffect?**

- `useEffect` is a React Hook.
- It runs after the component renders.
- It is commonly used to fetch API data.
- It can run once when the component loads.

**Syntax:**

```
useEffect(() => {
    // Side effect code
}, []);
```

## **2. Fetch API using useEffect**

Let's fetch users from JSONPlaceholder REST API.

**App.jsx**

```
import React, { useState, useEffect } from "react";

function App() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        fetch("https://jsonplaceholder.typicode.com/users")
            .then(response => response.json())
            .then(data => {
                setUsers(data);
            })
            .catch(error => {
                console.log("Error:", error);
            });

    }, []);

    return (
        <div>
            <h1>User List</h1>

            {users.map(user => (
                <div key={user.id}>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </div>
            ))}
        </div>
    );
}

export default App;
```

## **3. How does it work?**

**Component renders**

**useEffect() executes**

**fetch() calls REST API**

**API returns JSON data**

**setUsers(data) updates state**

**User list displays on screen**

## **4. Understanding the dependency array**

| Syntax                      | Execution           |
| --------------------------- | ------------------- |
| `useEffect(() => {})`       | After every render  |
| `useEffect(() => {}, [])`   | After initial mount |
| `useEffect(() => {}, [id])` | When `id` changes   |

## **5. Fetch API using async/await**

This is another commonly used approach.

```
import { useState, useEffect } from "react";

function App() {

    const [users, setUsers] = useState([]);

    useEffect(() => {

        const getUsers = async () => {
            try {
                const response = await fetch(
                    "https://jsonplaceholder.typicode.com/users"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch users");
                }

                const data = await response.json();
                setUsers(data);

            } catch (error) {
                console.log(error);
            }
        };

        getUsers();

    }, []);

    return (
        <div>
            <h1>Users</h1>

            {users.map(user => (
                <h3 key={user.id}>
                    {user.name}
                </h3>
            ))}
        </div>
    );
}

export default App;
```

## **6. Important interview questions**

1. What is useEffect in React?
2. Why do we use fetch inside useEffect?
3. What is the purpose of an empty dependency array `[]`?
4. What is the difference between useEffect and useState?
5. Can we use async directly with the useEffect callback?
6. How do you handle API errors in fetch?

**Remember:** Always check `response.ok` because `fetch()` does not automatically throw an error for HTTP error responses such as 404 or 500.

I can also create a **PDF slide presentation on React useEffect with Fetch API**, including syntax, examples, diagrams, and interview questions.



### **3. What is the purpose of an empty dependency array&#x20;**`[]`**&#x20;in useEffect?**

An empty dependency array `[]` tells React to run the `useEffect()` after the component is mounted, rather than after every render.

**Example:**

```
import { useEffect } from "react";

function App() {

    useEffect(() => {
        console.log("Component Mounted");
    }, []);

    return <h1>Hello React</h1>;
}

export default App;
```

**Output:**

```
Component Mounted
```

### **Important points**

1. means no dependencies.
2. Effect runs after the initial mount.
3. It does not rerun because of ordinary state or prop changes.
4. Commonly used for fetching API data.

**Interview answer:**

An empty dependency array in `useEffect` ensures that the effect runs only after the component mounts, making it useful for fetching API data when a component loads.

**Note:** In React Strict Mode (development), React may run the effect an extra time to help detect bugs.

# **React useEffect Dependency Array**

In ReactJS, the **dependency array** controls when the `useEffect()` function executes.

There are 3 types of dependency arrays.

## **1. No Dependency Array**

```
useEffect(() => {
    console.log("Effect Executed");
});
```

**Meaning:** useEffect runs after every render.

For example:

- Initial component render.
- State update.
- Props update that causes a render.

## **2. Empty Dependency Array&#x20;**`[]`

```
useEffect(() => {
    console.log("Component Mounted");
}, []);
```

**Meaning:** Runs after the initial mount. It does not rerun for ordinary state or prop updates.

Commonly used for API fetching.

## **3. Dependency with Variable&#x20;**`[count]`

```
import { useState, useEffect } from "react";

function App() {

    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("Count Changed:", count);
    }, [count]);

    return (
        <div>
            <h1>{count}</h1>

            <button onClick={() => setCount(count + 1)}>
                Increase
            </button>
        </div>
    );
}

export default App;
```

**Meaning:** useEffect runs when the `count` value changes.

## **Difference between all 3**

| Dependency    | When useEffect runs                          |
| ------------- | -------------------------------------------- |
| No array      | After every render                           |
| `[]`          | After initial mount                          |
| `[count]`     | After mount and whenever count changes       |
| `[name, age]` | After mount and whenever name or age changes |

## **Visual understanding**

**1. No dependency array**

Every render

Render → Effect → Render → Effect

**2. Empty dependency&#x20;**`[]`

Initial mount

Render → Effect → No rerun on ordinary updates

**3. Dependency&#x20;**`[count]`

When count changes

Render → Effect → Count changes → Effect

## **4. Practical example: Fetch API when ID changes**

```
import { useState, useEffect } from "react";

function App() {

    const [id, setId] = useState(1);
    const [user, setUser] = useState(null);

    useEffect(() => {

        fetch(`https://jsonplaceholder.typicode.com/users/${id}`)
            .then(res => res.json())
            .then(data => setUser(data));

    }, [id]);

    return (
        <div>
            <h2>User Details</h2>

            <button onClick={() => setId(id + 1)}>
                Next User
            </button>

            {user && (
                <>
                    <h3>{user.name}</h3>
                    <p>{user.email}</p>
                </>
            )}
        </div>
    );
}

export default App;
```

**Explanation:**

- Initially, ID is 1.
- API fetches user 1.
- Click Next User.
- ID changes to 2.
- useEffect runs again.
- API fetches user 2.

## **5. Test your knowledge**

**Q1. Which dependency array runs useEffect after every render?**

[]

[count]

No dependency array



**Q2. Which dependency array is commonly used for initial API fetching?**

[]

[count]

No dependency array



**Q3. When does useEffect with [count] run again?**

Every render

When count changes

Only when the page refreshes



Score: 0 / 3