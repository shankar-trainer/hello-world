# JavaScript Callback Tutorial

A callback is a function passed as an argument to another function. It is called later when a particular task is completed or an event occurs.

1. Basic callback example

javascript

function greet(name, callback) {
    console.log("Hello " + name);
    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Rahul", sayBye);

Output:

text

Hello Rahul
Goodbye!

Here:

- greet() is the main function.
- sayBye() is the callback function.
- callback() executes the function passed to greet().

2. Callback using an anonymous function

You can pass a function directly.

javascript

function calculate(a, b, callback) {
    callback(a + b);
}

calculate(10, 20, function(result) {
    console.log("Sum:", result);
});

Output:

text

Sum: 30

3. Callback using an arrow function

javascript

function calculate(a, b, callback) {
    callback(a + b);
}

calculate(5, 10, (result) => {
    console.log(result);
});

Output:

text

15

4. Asynchronous callback

Callbacks are commonly used with asynchronous operations.

javascript

console.log("Start");

setTimeout(() => {
    console.log("Hello after 2 seconds");
}, 2000);

console.log("End");

Output:

text

Start
End
Hello after 2 seconds

Why? Because setTimeout() schedules the callback to execute later.

5. Callback in array methods

JavaScript array methods also use callbacks.

javascript

let numbers = [1, 2, 3, 4, 5];

numbers.forEach((num) => {
    console.log(num);
});

Output:

text

1
2
3
4
5

6. Callback vs normal function

Normal function | Callback function
Called directly | Passed to another function
Executes when called | Executes when the receiving function calls it
Can work independently | Used to customize another function's behavior

7. Practice questions

Try these yourself!

Question 1: What will be the output?

javascript

function test(callback) {
    console.log("A");
    callback();
    console.log("C");
}

test(() => {
    console.log("B");
});

Choose the correct answer:

A, B, C

B, A, C

A, C, B

 Check answer

Next topics to learn:

1. Callback hell
2. Callback vs Promise
3. Async/await
4. Real-world callback examples

I can also teach you callbacks step by step with JavaScript coding exercises, from beginner to advanced.


# callback hell
Real-World JavaScript Callback Examples

Let's understand callbacks through practical examples.

1. Button click event

When a user clicks a button, JavaScript executes a callback function.

javascript

document.querySelector("button").addEventListener("click", () => {
    console.log("Button clicked!");
});

Here:

- addEventListener() is the main function.
- click is the event.
- () => {} is the callback.

2. Login system

Imagine a user logs in and then sees a welcome message.

javascript

function login(username, callback) {
    console.log(username + " logged in successfully");

    callback();
}

function showDashboard() {
    console.log("Welcome to Dashboard!");
}

login("Rahul", showDashboard);

Output:

text

Rahul logged in successfully
Welcome to Dashboard!

3. Data fetching simulation

javascript

function fetchData(callback) {
    setTimeout(() => {
        let data = "User data received";

        callback(data);
    }, 2000);
}

fetchData((result) => {
    console.log(result);
});

Output after 2 seconds:

text

User data received

4. Shopping website example

After placing an order, send a confirmation message.

javascript

function placeOrder(product, callback) {
    console.log(product + " order placed");

    callback();
}

function sendMessage() {
    console.log("Order confirmation sent!");
}

placeOrder("Laptop", sendMessage);

5. Callback with error handling

javascript

function divide(a, b, callback) {
    if (b === 0) {
        callback("Cannot divide by zero", null);
    } else {
        callback(null, a / b);
    }
}

divide(10, 2, (error, result) => {
    if (error) {
        console.log(error);
    } else {
        console.log("Result:", result);
    }
});

Output:

text

Result: 5

Practice challenge

Try this yourself.

Create a function orderFood() that:

1. Prints "Food ordered".
2. Calls a callback function.
3. The callback prints "Food delivered".

Your JavaScript code

function orderFood(callback) { // Write your code here } orderFood(() => { // Write your callback here });

 Show solution

My suggestion: Learn callback functions thoroughly before moving to Promises and async/await.

#promise 
JavaScript Promise Tutorial (Beginner to Advanced)

A Promise in JavaScript is an object that represents the eventual result of an asynchronous operation.

In simple words:

A Promise means: I will give you a result in the future, either success or failure.

For example:

- Fetching data from an API.
- Loading user information.
- Processing a payment.
- Reading data from a server.

1. Why do we need Promises?

Suppose we use callbacks:

javascript

function getData(callback) {
    setTimeout(() => {
        callback("Data received");
    }, 2000);
}

getData((result) => {
    console.log(result);
});

Callbacks work, but deeply nested callbacks can become difficult to manage. Promises provide a cleaner way to handle asynchronous operations.

2. Creating a Promise

Syntax:

javascript

let promise = new Promise((resolve, reject) => {
    // Asynchronous operation
});

A Promise has two important functions:

- resolve() – indicates success.
- reject() – indicates failure.

Example:

javascript

let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Task completed!");
    } else {
        reject("Task failed!");
    }
});

console.log(myPromise);

3. Using then() and catch()

These methods handle the Promise result.

javascript

let myPromise = new Promise((resolve, reject) => {
    let success = true;

    if (success) {
        resolve("Login successful");
    } else {
        reject("Login failed");
    }
});

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });

Output:

text

Login successful

Understanding:

Method | Purpose
then() | Handles successful result
catch() | Handles errors or rejection
finally() | Runs after settlement, whether success or failure

4. Promise with setTimeout()

Let's understand an asynchronous Promise.

javascript

let promise = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Data loaded successfully");
    }, 2000);

});

promise.then((result) => {
    console.log(result);
});

Output after 2 secondstext

Data loaded successfully

5. Promise with reject()

javascript

let promise = new Promise((resolve, reject) => {

    setTimeout(() => {
        reject("Something went wrong!");
    }, 2000);

});

promise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });

Output:

text

Something went wrong!

6. Promise chaining

Promise chaining means using multiple .then() methods one after another.

javascript

let promise = new Promise((resolve, reject) => {
    resolve(10);
});

promise
    .then((result) => {
        console.log(result);
        return result * 2;
    })
    .then((result) => {
        console.log(result);
        return result * 3;
    })
    .then((result) => {
        console.log(result);
    });

Output:

text

10
20
60

How does it work?

Promise resolves with 10

First then()

10 × 2 = 20

Second then()

20 × 3 = 60

Final result: 60

7. Promise states

A Promise has three states:

PendingWaiting for the result

The asynchronous operation has not finished.

FulfilledOperation successful

The Promise has been resolved.

RejectedOperation failed

The Promise has been rejected.

8. Promise with async/await

async/await makes Promise-based code easier to read.

Example:

javascript

function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received!");
        }, 2000);
    });
}

async function showData() {
    let result = await getData();

    console.log(result);
}

showData();

Output after 2 seconds:

text

Data received!

Remember:

- async makes a function return a Promise.
- await waits for a Promise to settle and gives its fulfilled value (or throws its rejection).

9. Real-world API example

Fetching user information from an API:

javascript

fetch("https://jsonplaceholder.typicode.com/users")
    .then((response) => {
        return response.json();
    })
    .then((users) => {
        console.log(users);
    })
    .catch((error) => {
        console.log("Error:", error);
    });

Here:

- fetch() returns a Promise.
- response.json() also returns a Promise.
- First then() processes the response.
- Second then() receives the user data.
- catch() handles errors.

10. Promise vs Callback

Callback | Promise
Function passed as argument | Object representing future result
Can create callback nesting | Supports chaining
Error handling can be harder | Supports .catch()
Uses callback functions | Uses then, catch, finally

11. Practice questions

Let's test your understanding.

JavaScript Promise Quiz

0/4 answered

1. Which method handles a successful Promise?

catch()

then()

finally()

2. Which function indicates Promise failure?

resolve()

return()

reject()

3. What are the three Promise states?

Start, Stop, End

Pending, Fulfilled, Rejected

Open, Close, Finish

4. What does await do?

Waits for a Promise to settle

Creates a callback

Deletes a Promise

 Submit answers

What to learn next

I recommend learning these topics in this order:

1. Promise chaining (advanced).
2. Promise.all().
3. Promise.race().
4. Promise.allSettled().
5. Promise.any().
6. Async/await with try/catch.
7. Real-world API projects.

Next step: Learn Promise.all(), Promise.race(), and Promise.allSettled() with practical JavaScript examples.


------------------------------------------------------------------------------------------

## async tutorial
JavaScript Asynchronous Programming – Complete Tutorial

JavaScript asynchronous programming allows your code to perform time-consuming operations without blocking the execution of other code.

Examples include:

- Fetching data from an API.
- Reading files.
- Database operations.
- Timers (setTimeout).
- Handling user interactions.
- Making HTTP requests.

Let's learn asynchronous JavaScript step by step, from beginner to advanced, with practical examples.

1. Synchronous JavaScript

By default, JavaScript executes code line by line.

javascript

console.log("Start");

console.log("Hello");

console.log("End");

Output:

text

Start
Hello
End

Each statement executes before the next one.

2. Asynchronous JavaScript

Asynchronous code allows certain operations to complete later without blocking the main execution flow.

javascript

console.log("Start");

setTimeout(() => {
    console.log("Hello after 2 seconds");
}, 2000);

console.log("End");

Output:

text

Start
End
Hello after 2 seconds

Why?

- setTimeout() schedules a callback.
- JavaScript continues executing the next statement.
- After the timer expires, the callback becomes eligible to execute.

3. What is the Call Stack?

The call stack manages the execution of JavaScript functions.

javascript

function first() {
    console.log("First");

    second();
}

function second() {
    console.log("Second");
}

first();

Execution:

1. first() enters the call stack.
2. console.log("First") executes.
3. second() enters the call stack.
4. console.log("Second") executes.
5. Both functions finish.

Understanding the call stack in JavaScript | by Sohaib zenati | Medium

medium.com (https://medium.com/%40sohaibzenati260/understanding-the-call-stack-in-javascript-a16900beac10?utm_source=chatgpt.com)

4. Event Loop

The event loop is an important part of JavaScript asynchronous programming.

JavaScript uses several components:

- Call Stack
- Web APIs (in browsers)
- Callback Queue (Task Queue)
- Microtask Queue
- Event Loop

🌀 JavaScript Event Loop: From Basics to Advanced (with Interview Q&A)

linkedin.com (https://www.linkedin.com/pulse/javascript-event-loop-from-basics-advanced-interview-qa-chand-shaikh-7g4if?utm_source=chatgpt.com)

Example:

javascript

console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

console.log("C");

Output:

text

A
C
B

Even with 0 milliseconds, the callback does not execute immediately.

5. Callback Functions

A callback is a function passed as an argument to another function.

javascript

function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("John", sayBye);

Output:

text

Hello John
Goodbye!

Asynchronous callback example

javascript

console.log("Start");

setTimeout(() => {
    console.log("Processing...");
}, 2000);

console.log("Finish");

Callback Hell

When multiple asynchronous operations depend on one another, callbacks can become deeply nested.

javascript

getUser(function(user) {
    getOrders(user.id, function(orders) {
        getProducts(orders, function(products) {
            console.log(products);
        });
    });
});

This is called callback hell.

Promises and async/await help solve this problem.

6. Promises

A Promise represents the eventual result of an asynchronous operation.

A Promise has three states:

Pending

Waiting

The asynchronous operation is still running.

Fulfilled

Success

The operation completed successfully.

Rejected

Failed

The operation failed.

Creating a Promise

javascript

const myPromise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Operation successful!");
    } else {
        reject("Something went wrong!");
    }

});

Consuming a Promise

javascript

myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    })
    .finally(() => {
        console.log("Operation completed");
    });

- then() handles successful results.
- catch() handles errors.
- finally() executes regardless of success or failure.

7. Promise Chaining

You can execute asynchronous operations one after another using Promise chaining.

javascript

function getUser() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve({ id: 1, name: "John" });
        }, 1000);
    });
}

function getOrders(user) {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve(["Order 1", "Order 2"]);
        }, 1000);
    });
}

getUser()
    .then(user => {
        console.log(user);
        return getOrders(user);
    })
    .then(orders => {
        console.log(orders);
    })
    .catch(error => {
        console.log(error);
    });

8. Async and Await

async and await make asynchronous JavaScript easier to read and write.

Async function

An async function always returns a Promise.

javascript

async function greet() {
    return "Hello JavaScript";
}

greet().then(result => {
    console.log(result);
});

Await keyword

await pauses execution inside the async function until the Promise settles.

javascript

function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received!");
        }, 2000);
    });
}

async function displayData() {

    console.log("Start");

    const result = await getData();

    console.log(result);

    console.log("End");
}

displayData();

Output:

text

Start
Data received!
End

Notice that await pauses the async function, not the entire JavaScript program.

9. Error Handling with Async/Await

Use try...catch to handle errors.

javascript

function fetchData() {
    return new Promise((resolve, reject) => {
        reject("Server error!");
    });
}

async function getData() {

    try {
        const result = await fetchData();

        console.log(result);

    } catch (error) {

        console.log("Error:", error);

    } finally {

        console.log("Finished");
    }
}

getData();

10. Fetch API

The Fetch API is used to make HTTP requests and retrieve data from servers.

javascript

async function getUsers() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users"
        );

        if (!response.ok) {
            throw new Error("HTTP error: " + response.status);
        }

        const users = await response.json();

        console.log(users);

    } catch (error) {

        console.log(error);

    }
}

getUsers();

Important:

- fetch() returns a Promise.
- response.json() also returns a Promise.
- await waits for each Promise to settle.
- Fetch does not automatically reject for HTTP errors such as 404 or 500, so check response.ok.

11. Promise.all()

Use Promise.all() when multiple asynchronous operations can execute simultaneously.

javascript

const promise1 = fetch(
    "https://jsonplaceholder.typicode.com/users"
);

const promise2 = fetch(
    "https://jsonplaceholder.typicode.com/posts"
);

async function getData() {

    const [users, posts] = await Promise.all([
        promise1,
        promise2
    ]);

    console.log(users);
    console.log(posts);
}

getData();

If any Promise rejects, Promise.all() rejects.

12. Other Important Promise Methods

Method | Purpose
Promise.all() | Wait for all; rejects if one rejects
Promise.allSettled() | Wait for all, regardless of outcome
Promise.race() | First settled Promise wins
Promise.any() | First fulfilled Promise wins

Example:

javascript

const p1 = Promise.resolve("One");
const p2 = Promise.resolve("Two");

Promise.all([p1, p2])
    .then(results => {
        console.log(results);
    });

Output:

text

["One", "Two"]

13. Microtask Queue vs Callback Queue

This is a very important JavaScript interview topic.

javascript

console.log("Start");

setTimeout(() => {
    console.log("Timeout");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");

Output:

text

Start
End
Promise
Timeout

Why?

- Synchronous code executes first.
- Promise callbacks enter the microtask queue.
- setTimeout callbacks enter the task queue.
- Microtasks are processed before the next task is executed.

14. Important Async JavaScript Concepts

Concept | Meaning
Call Stack | Executes functions
Event Loop | Coordinates asynchronous execution
Callback | Function passed to another function
Promise | Represents an eventual result
Async | Declares an asynchronous function
Await | Waits for a Promise inside async functions
Fetch | Makes HTTP requests
Microtask | High-priority queued asynchronous callback
Task Queue | Holds tasks such as timer callbacks

15. Practice Exercises

Try these questions to test your understanding.

JavaScript async quiz

0/4 answered

1. What will execute first?

console.log("A"); setTimeout(() => console.log("B"), 0); console.log("C");

A, B, C

A, C, B

B, A, C

2. What does an async function always return?

async function test() { return 10; }

Number

Promise

Undefined

3. Which method handles Promise rejection?

fetchData() .then(result => console.log(result)) .???(error => console.log(error));

finally()

catch()

resolve()

4. Which Promise method waits for all results, including failures?

Promise.???([p1, p2, p3]);

all()

race()

allSettled()

 Submit answers

16. Recommended Learning Roadmap

Learn these topics in this order:

1. Synchronous vs asynchronous JavaScript.
2. Call Stack and Execution Context.
3. JavaScript Runtime and Web APIs.
4. Event Loop.
5. Callback functions.
6. Callback Hell.
7. Promises and Promise chaining.
8. Async/Await.
9. Error handling.
10. Fetch API and HTTP requests.
11. Promise combinators.
12. Microtasks and Macrotasks.

Practical projects to build:

- Weather application using Fetch API.
- User listing application using async/await.
- Search application with API requests.
- Multiple API requests using Promise.all().
- Loading spinner with error handling.

My recommendation: Focus especially on the Event Loop, Promises, async/await, and Promise.all(). These concepts form the foundation of asynchronous JavaScript and are frequently tested in JavaScript interviews.

## fetch 

JavaScript Fetch API Tutorial

The JavaScript Fetch API is used to send HTTP requests and get data from servers or APIs.

It is commonly used to:

- Get data from an API.
- Send data to a server.
- Fetch JSON data.
- Submit forms.
- Update a webpage without reloading it.

1. Basic fetch() syntax

javascript

fetch("https://jsonplaceholder.typicode.com/posts")
  .then(response => response.json())
  .then(data => {
    console.log(data);
  })
  .catch(error => {
    console.log("Error:", error);
  });

How it works

1. fetch() sends an HTTP request.
2. .then(response => response.json()) converts the response into JSON.
3. .then(data => ...) receives the actual data.
4. .catch() handles network errors.

2. Using async/await with fetch

This is a cleaner and commonly preferred approach.

javascript

async function getData() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts"
    );

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.log("Error:", error);
  }
}

getData();

3. Fetch a single post

javascript

async function getPost() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts/1"
  );

  const data = await response.json();

  console.log(data.title);
  console.log(data.body);
}

getPost();

4. Fetch API with GET method

GET is used to retrieve data.

javascript

async function getUsers() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/users",
    {
      method: "GET"
    }
  );

  const users = await response.json();

  console.log(users);
}

getUsers();

5. Fetch API with POST method

POST is used to send data to a server.

javascript

async function createPost() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts",
    {
      method: "POST",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        title: "JavaScript",
        body: "Learning Fetch API",
        userId: 1
      })
    }
  );

  const data = await response.json();

  console.log(data);
}

createPost();

6. Fetch API with PUT method

PUT is generally used to replace an existing resource.

javascript

async function updatePost() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      method: "PUT",

      headers: {
        "Content-Type": "application/json"
      },

      body: JSON.stringify({
        id: 1,
        title: "Updated Title",
        body: "Updated Content",
        userId: 1
      })
    }
  );

  const data = await response.json();

  console.log(data);
}

updatePost();

7. Fetch API with DELETE method

javascript

async function deletePost() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts/1",
    {
      method: "DELETE"
    }
  );

  console.log("Status:", response.status);
}

deletePost();

8. Important Fetch API methods

Method | Purpose
fetch() | Send HTTP request
response.json() | Read JSON response
response.text() | Read text response
response.blob() | Read binary data
response.status | Get HTTP status
response.ok | Check HTTP success
response.headers | Access response headers

9. Important: Handle HTTP errors

One important thing: fetch() does not automatically reject promises for HTTP errors like 404 or 500.

Use response.ok:

javascript

async function getData() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts/1"
    );

    if (!response.ok) {
      throw new Error(`HTTP Error: ${response.status}`);
    }

    const data = await response.json();

    console.log(data);

  } catch (error) {
    console.log(error.message);
  }
}

getData();

10. Display API data on an HTML page

HTMLWrap linesCopy code


<!DOCTYPE html>
<html>
<head>
  <title>Fetch API Tutorial</title>
</head>
<body>

  <h2>Posts</h2>
  <div id="posts"></div>

  <script>
    async function getPosts() {
      try {
        const response = await fetch(
          "https://jsonplaceholder.typicode.com/posts"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch posts");
        }

        const posts = await response.json();

        const container = document.getElementById("posts");

        posts.slice(0, 5).forEach(post => {
          const div = document.createElement("div");

          const title = document.createElement("h3");
          title.textContent = post.title;

          const body = document.createElement("p");
          body.textContent = post.body;

          div.append(title, body);
          container.appendChild(div);
        });

      } catch (error) {
        console.log(error);
      }
    }

    getPosts();
  </script>

</body>
</html>


11. Practice exercises

Try these exercises to improve your Fetch API skills:

- Beginner: Fetch all users and display their names.
- Beginner: Fetch one post using its ID.
- Intermediate: Create a new post using POST.
- Intermediate: Add a loading message while fetching data.
- Advanced: Build a search application using an API.

12. Recommended learning order

1. JavaScript Promises
2. .then() and .catch()
3. async and await
4. Fetch API GET requests
5. POST, PUT, PATCH and DELETE
6. HTTP status codes
7. Error handling
8. Displaying API data in HTML

Free practice API: JSONPlaceholder (https://jsonplaceholder.typicode.com/?utm_source=chatgpt.com).

Would you like to continue with a complete Fetch API course with practical projects, starting from beginner level?

#roadmap

ES6 (JavaScript) Learning Roadmap

ES6 (ECMAScript 2015) introduced modern JavaScript features that make code cleaner, shorter, and easier to maintain.

Here is a beginner-to-advanced roadmap to learn ES6 step by step, with examples and practice topics.

1. Prerequisites: JavaScript basics

Before learning ES6, understand:

- Variables (var, basic scope)
- Data types
- Operators
- Conditional statements
- Loops
- Functions
- Arrays and objects
- Basic DOM manipulation

2. ES6 fundamentals

Start hereTopic | What to learn
let and const | Block scope and reassignment
Arrow functions | () => {}
Template literals | Backticks and ${}
Default parameters | Default function arguments
Destructuring | Array and object destructuring
Spread operator | ...
Rest parameters | ...args
Enhanced object literals | Short-hand properties and methods

Example:

javascript

// Old JavaScript
var name = "Rahul";
var age = 25;

// ES6
const user = {
  name: "Rahul",
  age: 25
};

const { name, age } = user;

const greet = () => {
  return `Hello ${name}, age ${age}`;
};

console.log(greet());

3. Arrays and objects (ES6)

Learn these concepts:

- map()
- filter()
- reduce()
- find()
- findIndex()
- some()
- every()
- includes()
- Object.keys()
- Object.values()
- Object.entries()
- Object.assign()

4. Advanced ES6 concepts

These are especially important for frontend development.

Topic | Description
Promises | Handle asynchronous operations
Classes | Object-oriented programming
Inheritance | extends and super
Modules | import and export
Symbol | Unique identifiers
Iterators | Custom iteration
Generators | function* and yield
Map | Key-value collections
Set | Unique values
WeakMap | Weakly held object keys
WeakSet | Weakly held object values

5. Asynchronous JavaScript

Learn in this order:

1. Synchronous vs asynchronous JavaScript
2. Callback functions
3. Callback hell
4. Promises
5. .then() and .catch()
6. Promise.all()
7. Promise.race()
8. async and await
9. Error handling with try...catch
10. Fetch API

Example:

javascript

async function getUsers() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    console.log(users);
  } catch (error) {
    console.log(error);
  }
}

getUsers();

6. ES6 practical projects

Build small projects to understand how ES6 works in real applications.

- To-do list using arrays and objects
- Shopping cart using map() and reduce()
- User management using destructuring
- Product filtering using filter()
- API data fetching using async/await
- Weather application using Fetch API
- CRUD application using ES6 modules

7. 30-day ES6 study plan

Days | Learning topics
1–3 | let, const, arrow functions
4–6 | Template literals, default parameters
7–9 | Destructuring
10–12 | Spread and rest operators
13–15 | Array methods
16–18 | Object methods and enhanced literals
19–21 | Classes and inheritance
22–23 | Map, Set, WeakMap, WeakSet
24–25 | Iterators and generators
26–27 | Promises
28–29 | Modules, async/await
30 | Build a mini project

8. Best learning resources

- MDN JavaScript Guide (https://developer.mozilla.org/en-US/docs/Web/JavaScript?utm_source=chatgpt.com) – Complete JavaScript documentation.
- Babel ES2015 Guide (https://babeljs.io/docs/learn?utm_source=chatgpt.com) – ES6 feature explanations.
- JavaScript.info (https://javascript.info/?utm_source=chatgpt.com) – Detailed tutorials and exercises.
- Official ES6 specification (https://262.ecma-international.org/6.0/?utm_source=chatgpt.com) – Original ECMAScript 2015 standard.

9. Test your ES6 knowledge

ES6 mini quiz

0/5 answered

1. Which keyword provides block scope?

var

let

Both

2. Which operator is used for spreading an array?

&

...

=>

3. Which method creates a new array by transforming elements?

map()

filter()

find()

4. Which object handles asynchronous operations?

Map

Set

Promise

5. Which syntax is used to import a module?

include

import

require only

 Submit answers

My recommendation: Don't just memorize ES6 syntax. Write small programs for every concept. Once you understand ES6, move to modern JavaScript (ES2017–ES2025), then DOM, React.js, and eventually Node.js.

---

Multiple Promises with Chaining in JavaScript

In JavaScript, Promise chaining means executing multiple asynchronous operations one after another using .then().

Each .then() receives the result returned by the previous .then().

1. Basic Promise Chaining

javascript

const promise = new Promise((resolve, reject) => {
    resolve(10);
});

promise
    .then((result) => {
        console.log(result); // 10
        return result * 2;
    })
    .then((result) => {
        console.log(result); // 20
        return result + 5;
    })
    .then((result) => {
        console.log(result); // 25
    })
    .catch((error) => {
        console.log(error);
    });

Output:

text

10
20
25

2. Multiple Promises with Chaining

Suppose we want to perform three asynchronous operations:

1. Get user details.
2. Get user orders.
3. Get order details.

javascript

function getUser() {
    return new Promise((resolve) => {
        resolve({ id: 1, name: "Rahul" });
    });
}

function getOrders(userId) {
    return new Promise((resolve) => {
        resolve(["Order 101", "Order 102"]);
    });
}

function getOrderDetails(order) {
    return new Promise((resolve) => {
        resolve(order + " - Delivered");
    });
}

getUser()
    .then((user) => {
        console.log("User:", user);
        return getOrders(user.id);
    })
    .then((orders) => {
        console.log("Orders:", orders);
        return getOrderDetails(orders[0]);
    })
    .then((details) => {
        console.log("Details:", details);
    })
    .catch((error) => {
        console.log("Error:", error);
    });

Output:

text

User: { id: 1, name: 'Rahul' }
Orders: ['Order 101', 'Order 102']
Details: Order 101 - Delivered

3. Promise Chaining with Multiple Independent Promises

You can also execute multiple promises together using Promise.all().

javascript

const promise1 = Promise.resolve("Apple");
const promise2 = Promise.resolve("Banana");
const promise3 = Promise.resolve("Mango");

Promise.all([promise1, promise2, promise3])
    .then((results) => {
        console.log(results);
        return results.length;
    })
    .then((count) => {
        console.log("Total fruits:", count);
    })
    .catch((error) => {
        console.log(error);
    });

Output:

text

['Apple', 'Banana', 'Mango']
Total fruits: 3

4. Promise Chaining vs Promise.all()

Promise chaining | Promise.all()
Executes operations sequentially when each depends on the previous result. | Executes independent promises concurrently.
Uses multiple .then() methods. | Accepts an array of promises.
Passes results from one step to another. | Returns all results together.

5. Important Rules

- Always return a promise or value inside .then() if the next step depends on it.
- Every .then() returns a new promise.
- Use .catch() to handle errors.
- Avoid deeply nested .then() calls; use chaining instead.

Remember:

javascript

promise1
    .then(result1 => {
        return promise2;
    })
    .then(result2 => {
        return promise3;
    })
    .then(result3 => {
        console.log(result3);
    })
    .catch(error => console.log(error));

This is called Promise Chaining.