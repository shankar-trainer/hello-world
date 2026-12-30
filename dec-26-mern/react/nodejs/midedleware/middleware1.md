What is Middleware in Node.js?

Middleware in Node.js is a function that executes between receiving an HTTP request and sending an HTTP response.

Middleware is commonly used with Express.js to perform tasks such as:

- Logging requests.
- Authentication and authorization.
- Validating request data.
- Parsing JSON data.
- Handling errors.
- Managing cookies and sessions.

1. How middleware works

Imagine a user sends a request to your server.

The request passes through middleware functions before reaching the final route handler.

Client Request

Middleware 1

Logger – Logs the request

Middleware 2

Authentication – Checks user login

Middleware 3

Validation – Checks request data

Route Handler

Processes the request

HTTP Response

2. Basic middleware example

Let's create a simple Express.js server.

javascript

const express = require('express');

const app = express();

// Middleware function
function logger(req, res, next) {
    console.log('Request received:', req.method, req.url);

    next();
}

// Register middleware
app.use(logger);

// Route handler
app.get('/', (req, res) => {
    res.send('Hello World!');
});

app.listen(3000, () => {
    console.log('Server running on port 3000');
});

Explanation:

- req: Contains information about the incoming request.
- res: Used to send a response to the client.
- next(): Passes control to the next middleware or route handler.
- app.use(logger): Registers the middleware in Express.

When you visit http://localhost:3000, the output will be:

Terminal:

text

Request received: GET /

Browser:

text

Hello World!

3. Types of middleware in Express.js

There are five commonly discussed types:

Type | Purpose
Application-level | Runs across an application
Router-level | Runs for a particular router
Built-in | Provided by Express
Third-party | Provided by external packages
Error-handling | Handles application errors

4. Real-world middleware examples

A. Authentication middleware

Checks whether a user is logged in.

javascript

function authMiddleware(req, res, next) {
    if (req.headers.authorization) {
        next();
    } else {
        res.status(401).send('Unauthorized');
    }
}

app.get('/dashboard', authMiddleware, (req, res) => {
    res.send('Welcome to Dashboard');
});

B. JSON parsing middleware

javascript

app.use(express.json());

This allows Express to read JSON data sent in the request body using req.body.

C. Third-party middleware

javascript

const cors = require('cors');

app.use(cors());

This enables Cross-Origin Resource Sharing according to the configured CORS policy.

5. Why do we use middleware?

Suppose you have 50 API routes in your application.

Without middleware, you might need to write authentication logic separately in every route.

With middleware, you write authentication logic once and reuse it wherever needed.

For example:

javascript

app.get('/profile', authMiddleware, profileController);

app.get('/orders', authMiddleware, orderController);

app.get('/settings', authMiddleware, settingsController);

This makes your application:

- More reusable.
- Easier to maintain.
- More secure when implemented correctly.
- Better organized.

Interview question: What is the difference between next() and res.send()?

next() | res.send()
Passes control forward | Sends response to client
Used in middleware | Used to finish a response
Does not normally end the request | Ends the response

Remember: Middleware is like a security checkpoint or processing station through which a request passes before reaching its destination.