# Asynchronous JavaScript – Complete Tutorial

Asynchronous JavaScript allows JavaScript to perform time-consuming tasks without blocking the execution of other code.

For example:

- Fetching data from an API.
- Reading files.
- Making HTTP requests.
- Using timers.
- Connecting to a database.

Let's learn asynchronous JavaScript step by step, from beginner to advanced.

## 1. Synchronous JavaScript

By default, JavaScript executes code line by line.

Example:

javascript

```javascript
console.log("First");

console.log("Second");

console.log("Third");
```

Output:

text

```text
First
Second
Third
```

This is called synchronous execution.

Each statement waits for the previous statement to finish.

## 2. What is Asynchronous JavaScript?

Asynchronous JavaScript allows certain operations to run without blocking the main JavaScript execution thread.

Example:

javascript

```javascript
console.log("First");

setTimeout(() => {
    console.log("Second");
}, 2000);

console.log("Third");
```

Output:

text

```text
First
Third
Second
```

Why?

- First executes immediately.
- `setTimeout()` schedules a callback.
- Third executes immediately.
- After approximately 2 seconds, Second executes.

Execution flow

1. Execute `console.log("First")`.
2. Schedule the timer for 2 seconds.
3. Execute `console.log("Third")`.
4. Timer finishes and callback enters the task queue.
5. Event loop schedules the callback on the call stack.
6. Execute `console.log("Second")`.

## 3. JavaScript Event Loop

The Event Loop is an important concept in asynchronous JavaScript.

JavaScript uses several important components:

1. Call Stack: Executes JavaScript functions.
2. Web APIs: Handle operations such as timers and network requests in browsers.
3. Callback Queue (Task Queue): Stores callbacks from tasks such as timers.
4. Microtask Queue: Stores promise callbacks and other microtasks.
5. Event Loop: Coordinates when queued callbacks can execute.

🌀 JavaScript Event Loop: From Basics to Advanced (with Interview Q&A)

[linkedin.com](<https://www.linkedin.com/pulse/javascript-event-loop-from-basics-advanced-interview-qa-chand-shaikh-7g4if?utm_source=chatgpt.com>)

Example:

javascript

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Timer");
}, 0);

Promise.resolve().then(() => {
    console.log("Promise");
});

console.log("End");
```

Output:

text

```text
Start
End
Promise
Timer
```

Why does Promise execute before setTimeout?

Because:

- Promise callbacks go into the Microtask Queue.
- Timer callbacks go into the Task Queue.
- Microtasks are processed before the next task is taken from the task queue.

## 4. Callbacks

A callback is a function passed as an argument to another function.

Example:

javascript

```javascript
function greet(name, callback) {
    console.log("Hello " + name);

    callback();
}

function sayBye() {
    console.log("Goodbye!");
}

greet("Rahul", sayBye);
```

Output:

text

```text
Hello Rahul
Goodbye!
```

### Asynchronous callback example

javascript

```javascript
console.log("Start");

setTimeout(function () {
    console.log("Hello after 2 seconds");
}, 2000);

console.log("End");
```

### Callback Hell

When multiple asynchronous callbacks are nested inside each other, code becomes difficult to maintain.

javascript

```javascript
getUser(function(user) {

    getOrders(user.id, function(orders) {

        getPayment(orders[0].id, function(payment) {

            console.log(payment);

        });

    });

});
```

This problem is called Callback Hell.

Promises and async/await help solve this problem.

## 5. Promises

A Promise represents the eventual result of an asynchronous operation.

A Promise has three states:

Pending

Initial state

The asynchronous operation is still running.

Fulfilled

Resolved

The operation completed successfully.

Rejected

Failed

The operation failed.

### Creating a Promise

javascript

```javascript
const myPromise = new Promise((resolve, reject) => {

    let success = true;

    if (success) {
        resolve("Operation successful!");
    } else {
        reject("Operation failed!");
    }

});
```

Here:

- `resolve()` means success.
- `reject()` means failure.

### Using then() and catch()

javascript

```javascript
myPromise
    .then((result) => {
        console.log(result);
    })
    .catch((error) => {
        console.log(error);
    });
```

Output:

text

```text
Operation successful!
```

### Promise with setTimeout()

javascript

```javascript
const myPromise = new Promise((resolve, reject) => {

    setTimeout(() => {
        resolve("Data received!");
    }, 2000);

});

console.log("Fetching data...");

myPromise.then((result) => {
    console.log(result);
});
```

Output:

text

```text
Fetching data...
Data received!
```

## 6. Promise Methods

JavaScript provides several useful Promise methods.

### Promise.all()

Waits for all promises to fulfill. Rejects if any input promise rejects.

javascript

```javascript
const p1 = Promise.resolve("Apple");
const p2 = Promise.resolve("Banana");
const p3 = Promise.resolve("Orange");

Promise.all([p1, p2, p3])
    .then((results) => {
        console.log(results);
    });
```

Output:

javascript

```javascript
["Apple", "Banana", "Orange"]
```

### Promise.allSettled()

Waits for all promises to settle, whether fulfilled or rejected.

javascript

```javascript
Promise.allSettled([
    Promise.resolve("Success"),
    Promise.reject("Error")
]).then((results) => {
    console.log(results);
});
```

### Promise.race()

Returns the result of the first promise to settle.

javascript

```javascript
const p1 = new Promise(resolve =>
    setTimeout(() => resolve("First"), 1000)
);

const p2 = new Promise(resolve =>
    setTimeout(() => resolve("Second"), 2000)
);

Promise.race([p1, p2])
    .then(console.log);
```

Output:

text

```text
First
```

### Promise.any()

Returns the first fulfilled promise. It rejects with an AggregateError if all promises reject.

javascript

```javascript
Promise.any([
    Promise.reject("Error 1"),
    Promise.resolve("Success"),
    Promise.resolve("Success 2")
]).then(console.log);
```

Output:

text

```text
Success
```

## 7. Async and Await

`async` and `await` provide a cleaner way to write asynchronous JavaScript.

They make Promise-based code easier to read.

### Async keyword

A function declared with `async` always returns a Promise.

javascript

```javascript
async function greet() {
    return "Hello JavaScript";
}

greet().then((result) => {
    console.log(result);
});
```

Output:

text

```text
Hello JavaScript
```

### Await keyword

`await` pauses the execution of its surrounding async function until a Promise settles.

Example:

javascript

```javascript
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received");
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
```

Output:

text

```text
Start
Data received
End
```

Important: `await` pauses the async function, not the entire JavaScript application.

### Async/Await with Error Handling

Use `try...catch` to handle errors.

javascript

```javascript
async function getUser() {

    try {

        const response = await fetch(
            "https://jsonplaceholder.typicode.com/users/1"
        );

        if (!response.ok) {
            throw new Error("Failed to fetch user");
        }

        const data = await response.json();

        console.log(data);

    } catch (error) {

        console.log("Error:", error.message);

    }

}

getUser();
```

This example fetches user information from an API.

## 8. Fetch API

The Fetch API is used to make HTTP requests.

### GET Request

javascript

```javascript
async function getUsers() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
    );

    const users = await response.json();

    console.log(users);

}

getUsers();
```

### POST Request

javascript

```javascript
async function createUser() {

    const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({
                name: "John",
                email: "john@example.com"
            })
        }
    );

    const result = await response.json();

    console.log(result);
}

createUser();
```

## 9. Sequential vs Parallel Execution

This is an important concept for JavaScript interviews and real-world development.

### Sequential execution

One operation waits for the previous operation to finish.

javascript

```javascript
async function run() {

    const result1 = await task1();

    const result2 = await task2();

    const result3 = await task3();

}
```

If each task takes 2 seconds, total time is approximately 6 seconds.

### Parallel execution

Multiple independent operations start without waiting for each other.

javascript

```javascript
async function run() {

    const results = await Promise.all([
        task1(),
        task2(),
        task3()
    ]);

    console.log(results);

}
```

If all three tasks take 2 seconds, total time is approximately 2 seconds.

Sequential vs Parallel

Sequential – approximately 6 seconds

Task 1

Task 2

Task 3

Parallel – approximately 2 seconds

Task 1

Task 2

Task 3

Illustrative timings assuming each task takes 2 seconds.

## 10. Important Concepts to Learn

| Concept | Purpose |
| --- | --- |
| Callback | Pass a function to another function |
| Promise | Handle future results |
| resolve() | Fulfill a Promise |
| reject() | Reject a Promise |
| then() | Handle fulfillment |
| catch() | Handle rejection |
| finally() | Run cleanup after settlement |
| async | Declare an async function |
| await | Wait for a Promise inside an async function |
| Promise.all() | Wait for all fulfillments |
| Promise.race() | First settled result |
| Promise.allSettled() | Wait for all outcomes |
| Promise.any() | First fulfillment |
| Event Loop | Coordinate asynchronous execution |

## 11. Practice Questions

Test your understanding with these interactive questions.

JavaScript Async Quiz

0/5 answered

1. What is the output?

console.log("A"); setTimeout(() =\> console.log("B"), 0); console.log("C");

A B C

A C B

B A C

2. Which queue has higher priority?

Promise.resolve().then(callback);

Task Queue

Microtask Queue

Call Stack

3. What does an async function always return?

async function test() { return 10; }

Number

Promise

Undefined

4. Which method waits for all promises to settle?

Promise.\_\_\_\_\_\_\_\_(\[p1, p2\]);

all()

race()

allSettled()

5. What does await do?

const result = await getData();

Stops all JavaScript

Pauses the surrounding async function

Rejects the Promise

 Submit answers

## 12. Recommended Learning Roadmap

Follow this order to master asynchronous JavaScript:

1. Synchronous vs asynchronous execution.
2. Callbacks and callback hell.
3. JavaScript Event Loop.
4. Call Stack and Web APIs.
5. Promises and Promise chaining.
6. Promise methods.
7. Async and Await.
8. Fetch API and REST APIs.
9. Error handling with try/catch.
10. Sequential and parallel execution.
11. Microtasks and macrotasks.
12. Real-world API projects.

My recommendation: Spend extra time understanding the Event Loop, Promises, and async/await. These three concepts form the foundation of asynchronous JavaScript.

Next, I can teach you the JavaScript Event Loop in depth with visual diagrams, code execution traces, and tricky interview questions.