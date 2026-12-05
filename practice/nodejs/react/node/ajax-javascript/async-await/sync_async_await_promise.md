In JavaScript, synchronous (sync) and asynchronous (async) describe how code executes and handles tasks.

The main difference is:

- Synchronous: Executes code one line at a time. The next operation waits until the current one finishes.
- Asynchronous: Allows JavaScript to continue executing other code while waiting for a task to complete.

## 1\. Synchronous JavaScript

Synchronous code executes sequentially, blocking the next operation until the current operation finishes.

javascript

```javascript
console.log("Start");

function task() {
    console.log("Task running");
}

task();

console.log("End");
```

Output:

text

```text
Start
Task running
End
```

Execution flow:

1. Print `Start`
2. Execute `task()`
3. Print `Task running`
4. Print `End`

Sequential execution

## 2\. Asynchronous JavaScript

Asynchronous code allows time-consuming operations to complete in the background while other JavaScript code continues executing.

Example using `setTimeout()`:

javascript

```javascript
console.log("Start");

setTimeout(() => {
    console.log("Task running");
}, 2000);

console.log("End");
```

Output:

text

```text
Start
End
Task running
```

Why?

1. `Start` prints.
2. `setTimeout()` schedules a callback.
3. JavaScript continues and prints `End`.
4. After approximately 2 seconds, the callback executes.

Execution flow

Main thread

`Start` → Schedule timer → `End`

Timer

Wait approximately 2 seconds → Execute callback

## 3\. Promise in JavaScript

A Promise represents the eventual result of an asynchronous operation.

It has three states:

- Pending
- Fulfilled
- Rejected

javascript

```javascript
console.log("Start");

const promise = new Promise((resolve, reject) => {
    resolve("Data received");
});

promise.then((result) => {
    console.log(result);
});

console.log("End");
```

Output:

text

```text
Start
End
Data received
```

Why does this happen?

Because `.then()` callbacks execute through the microtask queue, after the current synchronous code finishes.

## 4\. Async/Await

`async` and `await` make asynchronous code easier to read.

javascript

```javascript
async function getData() {
    console.log("Fetching...");

    const result = await new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received");
        }, 2000);
    });

    console.log(result);
}

console.log("Start");

getData();

console.log("End");
```

Output:

text

```text
Start
Fetching...
End
Data received
```

Important points:

- `async` makes a function return a Promise.
- `await` pauses execution inside that async function until the Promise settles.
- It does not block the entire JavaScript thread.

## 5\. Sync vs Async: Comparison

| Feature | Synchronous | Asynchronous |
| --- | --- | --- |
| Execution | Sequential | Non-blocking approach |
| Waiting | Blocks next operation | Other code can continue |
| Complexity | Usually simpler | Requires async handling |
| Common examples | Calculations, normal functions | API calls, timers, file operations |
| Tools | Normal functions | Promises, async/await, callbacks |

## 6\. Real-world example

Imagine ordering food at a restaurant.

Toast Announces API Partner Program With Restaurant Technology Solutions | Toast POS

Synchronous

You place an order and stand at the counter. Nobody else can be served until your order is ready.

Repeat Business Is The Real Key To Restaurant Success

Asynchronous

You place an order, receive a token, sit down, and do other things while the food is prepared.

## 7\. Test your understanding

What will be the output of this JavaScript code?

javascript

```javascript
console.log("A");

setTimeout(() => {
    console.log("B");
}, 0);

Promise.resolve().then(() => {
    console.log("C");
});

console.log("D");
```

A → B → C → D

A → D → B → C

A → D → C → B

A → C → D → B

 Check answer

Important concept to remember: JavaScript is single-threaded in its main execution context, but its event loop, task queues, and runtime APIs enable asynchronous behavior.

I can also explain the JavaScript Event Loop, Call Stack, Microtask Queue, and Callback Queue with a visual step-by-step example, which is the key to mastering sync vs async.

=====================================================================================

In JavaScript, Promise vs async/await are two ways to handle asynchronous operations.

The important thing to understand is that async/await is built on top of Promises. They are not two completely different asynchronous mechanisms.

## 1. What is a Promise?

A Promise is an object that represents the future result of an asynchronous operation.

Example:

javascript

```javascript
const getData = new Promise((resolve, reject) => {
    setTimeout(() => {
        resolve("Data received!");
    }, 2000);
});

getData.then((result) => {
    console.log(result);
}).catch((error) => {
    console.log(error);
});
```

Output after 2 seconds:

text

```text
Data received!
```

A Promise has three states:

Pending

Operation is still running

Fulfilled

Operation succeeded

Rejected

Operation failed

## 2. What is async/await?

Async/await provides a cleaner way to write code that uses Promises.

The same example using async/await:

javascript

```javascript
function getData() {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Data received!");
        }, 2000);
    });
}

async function fetchData() {
    const result = await getData();

    console.log(result);
}

fetchData();
```

Output:

text

```text
Data received!
```

Here:

- `async` makes a function return a Promise.
- `await` waits for a Promise to settle before continuing inside that async function.
- The rest of the JavaScript application can continue running.

## 3. Promise vs async/await

| Feature | Promise | Async/await |
| --- | --- | --- |
| Syntax | `.then()` and `.catch()` | `async` and `await` |
| Readability | Can become complex with chains | Usually easier to read |
| Error handling | `.catch()` | `try/catch` |
| Return value | Promise object | Always returns a Promise |
| Execution | Asynchronous | Asynchronous |
| Foundation | Core JavaScript API | Syntax built on Promises |

## 4. Error handling comparison

Using Promise:

javascript

```javascript
getData()
    .then((data) => {
        console.log(data);
    })
    .catch((error) => {
        console.log(error);
    });
```

Using async/await:

javascript

```javascript
async function fetchData() {
    try {
        const data = await getData();
        console.log(data);
    } catch (error) {
        console.log(error);
    }
}

fetchData();
```

Both approaches handle errors.

## 5. Multiple API calls

Imagine you need to fetch a user's details and then fetch their orders.

Using Promise chaining:

javascript

```javascript
getUser()
    .then((user) => {
        return getOrders(user.id);
    })
    .then((orders) => {
        console.log(orders);
    })
    .catch((error) => {
        console.log(error);
    });
```

Using async/await:

javascript

```javascript
async function fetchUserOrders() {
    try {
        const user = await getUser();

        const orders = await getOrders(user.id);

        console.log(orders);
    } catch (error) {
        console.log(error);
    }
}
```

The async/await version often looks more like normal synchronous code.

## 6. Important: Parallel execution

One common mistake is thinking that `await` always makes code faster or that multiple awaits run simultaneously.

Consider:

Sequential execution:

javascript

```javascript
const user = await getUser();
const products = await getProducts();
const orders = await getOrders();
```

Each operation waits for the previous one.

Parallel execution:

javascript

```javascript
const [user, products, orders] = await Promise.all([
    getUser(),
    getProducts(),
    getOrders()
]);
```

All three operations start without waiting for each other.

Sequential

User API → Products API → Orders API

Parallel

User API

Together

Products API

Orders API

## 7. Interview question

What will be the output?

javascript

```javascript
async function test() {
    console.log("A");

    await Promise.resolve();

    console.log("B");
}

console.log("C");

test();

console.log("D");
```

C → A → B → D

C → A → D → B

A → B → C → D

C → D → A → B

 Submit answer

Final takeaway:

- Promise = handles asynchronous results.
- async/await = cleaner syntax for working with Promises.
- Promise.all() = runs multiple independent asynchronous operations concurrently.

Learning the Event Loop and Promise Microtask Queue next will make these concepts much easier to understand.