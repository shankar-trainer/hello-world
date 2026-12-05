Let's build an Express.js REST API for Book Management using MVC architecture, just like the Employee API example.

Instead of employee data, we will store book information in a static JavaScript file (`book.js`). We will implement all five CRUD operations without using MySQL or MongoDB.

# 1. Project structure

text

```text
express-book-mvc/
│
├── data/
│   └── book.js
│
├── models/
│   └── bookModel.js
│
├── controllers/
│   └── bookController.js
│
├── routes/
│   └── bookRoutes.js
│
├── app.js
└── package.json
```

# 2. Install Express

Create the project:

bash

```bash
mkdir express-book-mvc
cd express-book-mvc

npm init -y

npm install express
npm install --save-dev nodemon
```

# 3. Static data – data/book.js

This file contains our books as a JavaScript array.

javascript

```javascript
const books = [
    {
        id: 1,
        title: "The Alchemist",
        author: "Paulo Coelho",
        price: 350,
        category: "Fiction"
    },
    {
        id: 2,
        title: "Atomic Habits",
        author: "James Clear",
        price: 450,
        category: "Self Help"
    },
    {
        id: 3,
        title: "Rich Dad Poor Dad",
        author: "Robert Kiyosaki",
        price: 300,
        category: "Finance"
    }
];

module.exports = books;
```

Here:

- `id` – Unique book ID.
- `title` – Book name.
- `author` – Book author.
- `price` – Book price.
- `category` – Book category.

# 4. Model – models/bookModel.js

The Model handles all operations on book data.

javascript

```javascript
const books = require("../data/book");

// GET all books
exports.getAllBooks = () => {
    return books;
};

// GET book by ID
exports.getBookById = (id) => {
    return books.find(book => book.id === Number(id));
};

// POST add new book
exports.addBook = (book) => {

    const newBook = {
        id: books.length
            ? Math.max(...books.map(book => book.id)) + 1
            : 1,
        ...book
    };

    books.push(newBook);

    return newBook;
};

// PUT update book
exports.updateBook = (id, data) => {

    const book = books.find(
        book => book.id === Number(id)
    );

    if (!book) {
        return null;
    }

    Object.assign(book, data, { id: book.id });

    return book;
};

// DELETE book
exports.deleteBook = (id) => {

    const index = books.findIndex(
        book => book.id === Number(id)
    );

    if (index === -1) {
        return null;
    }

    return books.splice(index, 1)[0];
};
```

Understand the Model:

| Function | Purpose |
| --- | --- |
| `getAllBooks()` | Returns all books |
| `getBookById(id)` | Finds a book using ID |
| `addBook(book)` | Adds a new book |
| `updateBook(id, data)` | Updates an existing book |
| `deleteBook(id)` | Removes a book |

# 5. Controller – controllers/bookController.js

The Controller handles HTTP requests and responses.

javascript

```javascript
const Book = require("../models/bookModel");

// GET all books
exports.getBooks = (req, res) => {

    const books = Book.getAllBooks();

    res.status(200).json({
        success: true,
        data: books
    });
};

// GET book by ID
exports.getBook = (req, res) => {

    const book = Book.getBookById(req.params.id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.status(200).json({
        success: true,
        data: book
    });
};

// POST create book
exports.createBook = (req, res) => {

    const { title, author, price, category } = req.body;

    if (!title || !author || price == null || !category) {
        return res.status(400).json({
            success: false,
            message: "All fields are required"
        });
    }

    const book = Book.addBook({
        title,
        author,
        price,
        category
    });

    res.status(201).json({
        success: true,
        message: "Book created successfully",
        data: book
    });
};

// PUT update book
exports.updateBook = (req, res) => {

    const book = Book.updateBook(
        req.params.id,
        req.body
    );

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Book updated successfully",
        data: book
    });
};

// DELETE book
exports.deleteBook = (req, res) => {

    const book = Book.deleteBook(req.params.id);

    if (!book) {
        return res.status(404).json({
            success: false,
            message: "Book not found"
        });
    }

    res.status(200).json({
        success: true,
        message: "Book deleted successfully",
        data: book
    });
};
```

What happens in the Controller?

For example:

javascript

```javascript
const book = Book.getBookById(req.params.id);
```

- `req.params.id` gets the ID from the URL.
- `Book.getBookById()` calls the Model.
- The Model searches the JavaScript array.
- The Model returns the matching book.
- The Controller sends the response using `res.json()`.

# 6. Routes – routes/bookRoutes.js

Routes connect API endpoints to Controller functions.

javascript

```javascript
const express = require("express");

const router = express.Router();

const bookController = require("../controllers/bookController");

// GET all books
router.get("/", bookController.getBooks);

// GET book by ID
router.get("/:id", bookController.getBook);

// POST new book
router.post("/", bookController.createBook);

// PUT update book
router.put("/:id", bookController.updateBook);

// DELETE book
router.delete("/:id", bookController.deleteBook);

module.exports = router;
```

Here we define five API endpoints.

# 7. Main file – app.js

This is the entry point of our Express application.

javascript

```javascript
const express = require("express");

const app = express();

const bookRoutes = require("./routes/bookRoutes");

// Middleware
app.use(express.json());

// Book API routes
app.use("/api/books", bookRoutes);

// Home route
app.get("/", (req, res) => {
    res.send("Book Management API is running");
});

// Server
const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
```

Understand this important line:

javascript

```javascript
app.use("/api/books", bookRoutes);
```

It means all requests starting with `/api/books` will be handled by `bookRoutes.js`.

For example:

text

```text
/api/books
/api/books/1
/api/books/2
```

# 8. Configure package.json

Add these scripts inside `package.json`:

json

```json
"scripts": {
    "start": "node app.js",
    "dev": "nodemon app.js"
}
```

# 9. Run the application

bash

```bash
npm run dev
```

Expected output:

text

```text
Server running at http://localhost:3000
```

# 10. Test CRUD APIs using Postman

Base URL:

text

```text
http://localhost:3000/api/books
```

Here are all five endpoints:

| HTTP Method | Endpoint | Operation |
| --- | --- | --- |
| GET | `/api/books` | Get all books |
| GET | `/api/books/1` | Get book by ID |
| POST | `/api/books` | Add a new book |
| PUT | `/api/books/1` | Update a book |
| DELETE | `/api/books/1` | Delete a book |

## A. GET – Get all books

GEThttp

```http
http://localhost:3000/api/books
```

Expected response:

json

```json
{
    "success": true,
    "data": [
        {
            "id": 1,
            "title": "The Alchemist",
            "author": "Paulo Coelho",
            "price": 350,
            "category": "Fiction"
        },
        {
            "id": 2,
            "title": "Atomic Habits",
            "author": "James Clear",
            "price": 450,
            "category": "Self Help"
        }
    ]
}
```

## B. GET – Get book by ID

GEThttp

```http
http://localhost:3000/api/books/2
```

Expected response:

json

```json
{
    "success": true,
    "data": {
        "id": 2,
        "title": "Atomic Habits",
        "author": "James Clear",
        "price": 450,
        "category": "Self Help"
    }
}
```

## C. POST – Add a new book

POSTURL:

http

```http
http://localhost:3000/api/books
```

In Postman:

- Select POST.
- Go to Body.
- Select raw.
- Select JSON.

Request body:

json

```json
{
    "title": "The Power of Now",
    "author": "Eckhart Tolle",
    "price": 400,
    "category": "Spirituality"
}
```

Expected response:

json

```json
{
    "success": true,
    "message": "Book created successfully",
    "data": {
        "id": 4,
        "title": "The Power of Now",
        "author": "Eckhart Tolle",
        "price": 400,
        "category": "Spirituality"
    }
}
```

## D. PUT – Update a book

PUTURL:

http

```http
http://localhost:3000/api/books/1
```

Request body:

json

```json
{
    "title": "The Alchemist - Updated",
    "author": "Paulo Coelho",
    "price": 500,
    "category": "Novel"
}
```

Expected response:

json

```json
{
    "success": true,
    "message": "Book updated successfully",
    "data": {
        "id": 1,
        "title": "The Alchemist - Updated",
        "author": "Paulo Coelho",
        "price": 500,
        "category": "Novel"
    }
}
```

## E. DELETE – Delete a book

DELETEURL:

http

```http
http://localhost:3000/api/books/2
```

Expected response:

json

```json
{
    "success": true,
    "message": "Book deleted successfully",
    "data": {
        "id": 2,
        "title": "Atomic Habits",
        "author": "James Clear",
        "price": 450,
        "category": "Self Help"
    }
}
```

# 11. Understand the complete MVC data flow

This is how a request travels through your application.

Postman / Client

GET /api/books/1

app.js

Forwards request to bookRoutes

bookRoutes.js

Matches GET /:id

bookController.js

Calls getBookById(1)

bookModel.js

Searches the books array

book.js

Returns the matching book object

Response

Model → Controller → Postman

## 12. Important concepts to remember

| Concept | Meaning |
| --- | --- |
| `req.params` | Gets values from URL parameters |
| `req.body` | Gets data sent in the request body |
| `res.json()` | Sends JSON response |
| `res.status()` | Sets HTTP status code |
| `find()` | Finds an object in an array |
| `findIndex()` | Finds an object's array position |
| `push()` | Adds an object to an array |
| `splice()` | Removes an object from an array |
| `Object.assign()` | Updates an object |

Important limitation: Since we are using a static JavaScript array, all added, updated, and deleted books exist only in memory. Restarting the server resets the original data.

# 13. Practice exercise

Try answering these questions to make sure you understand the Book MVC project.

Test your knowledge

0/4

1. Which endpoint returns all books?

GET /api/books

POST /api/books

GET /api/books/:id

2. Where does the new book information come from when using POST?

req.params

req.body

req.query

3. Which function adds a new book to the array?

find()

splice()

push()

4. Which file connects the URL to the controller?

book.js

bookRoutes.js

bookModel.js

 Submit answers

Next step: Once you understand this static-data Book API, you can build the same project using MySQL, where the Model performs database queries instead of JavaScript array operations.