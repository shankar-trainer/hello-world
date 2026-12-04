To implement a complete MVC (Model-View-Controller) pattern in Express, you must manually organize your folders because Express is "un-opinionated" and doesn't provide a default structure.

Below is a complete, runnable example of a simple **Book Management** app.

### 1. Folder Structure
```text
book-app/
├── models/
│   └── bookModel.js      # Data logic (Model)
├── controllers/
│   └── bookController.js # Request handling (Controller)
├── routes/
│   └── bookRoutes.js     # Route definitions
├── views/
│   └── index.ejs         # UI Template (View)
├── app.js                # Application entry point
└── package.json
```

### 2. Implementation

First, install dependencies: `npm install express ejs`

**`models/bookModel.js`** (The Model)
Handles data. In a real app, this would connect to MongoDB or PostgreSQL.
```javascript
const books = [
    { id: 1, title: "The Hobbit", author: "J.R.R. Tolkien" },
    { id: 2, title: "1984", author: "George Orwell" }
];

exports.getAllBooks = () => {
    return books; // Simulating a database call
};
```

**`controllers/bookController.js`** (The Controller)
The "brain" that connects the Model and the View.
```javascript
const Book = require('../models/bookModel');

exports.getBooksPage = (req, res) => {
    const books = Book.getAllBooks(); // 1. Get data from Model
    res.render('index', { books });   // 2. Send data to View
};
```

**`routes/bookRoutes.js`** (The Router)
Maps URLs to Controller functions.
```javascript
const express = require('express');
const router = express.Router();
const bookController = require('../controllers/bookController');

router.get('/', bookController.getBooksPage);

module.exports = router;
```

**`views/index.ejs`** (The View)
The HTML template that displays the data.
```html
<!DOCTYPE html>
<html>
<head><title>My Library</title></head>
<body>
    <h1>Book List</h1>
    <ul>
        <% books.forEach(book => { %>
            <li><strong><%= book.title %></strong> by <%= book.author %></li>
        <% }) %>
    </ul>
</body>
</html>
```

**`app.js`** (The Entry Point)
Ties everything together.
```javascript
const express = require('express');
const app = express();
const bookRoutes = require('./routes/bookRoutes');

app.set('view engine', 'ejs'); // Set EJS as the template engine

app.use('/', bookRoutes); // Use the MVC routes

app.listen(3000, () => console.log('Server running on http://localhost:3000'));
```

### Summary of the flow:
1. **Request**: User visits `http://localhost:3000/`.
2. **Router**: `bookRoutes.js` sees the `/` path and calls `bookController.getBooksPage`.
3. **Controller**: `bookController` asks `bookModel` for the list of books.
4. **Model**: `bookModel` returns the array of books.
5. **Controller**: `bookController` takes that array and "renders" it into `index.ejs`.
6. **View**: `index.ejs` generates the final HTML and sends it back to the user's browser.