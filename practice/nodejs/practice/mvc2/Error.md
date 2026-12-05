The error occurs because you're trying to use `req` and `res` inside the router file:

javascript

```javascript
router.get("/", bookController.getBooks(req, res))
```

Here, `req` and `res` are not defined. Express provides them automatically when a request comes in.

### Correct code

Use the function reference, without calling it:

javascript

```javascript

const express = require('express');
const router = express.Router();

const bookController = require('../controller/bookController');

console.log(bookController.getBooks);

router.get("/", bookController.getBooks);

module.exports = router;
```

### Why does this work?

There are two different things:

1\. Function reference (CORRECT)

javascript

```javascript
router.get("/", bookController.getBooks);
```

- You pass the function to Express.
- Express calls it when someone sends a GET request.
- Express automatically passes `req` and `res`.

2\. Function execution (INCORRECT)

javascript

```javascript
router.get("/", bookController.getBooks(req, res));
```

- JavaScript immediately tries to execute `getBooks()`.
- But `req` and `res` don't exist in this file.
- Therefore, you get `ReferenceError: req is not defined`.

### Example controller

Your `bookController.js` might look like this:

javascript

```javascript
exports.getBooks = (req, res) => {
    res.send("All books");
};
```

### Remember this rule

| Code | Meaning |
| --- | --- |
| `getBooks` | Function reference |
| `getBooks()` | Function execution |
| `router.get("/", getBooks)` | Express handles execution |

Think of it this way: You are giving Express the responsibility to call your controller when a request arrives. You should not call it yourself.