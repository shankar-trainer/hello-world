To build an Express REST application with Views and Models using the native MongoDB driver (MongoClient), organize your project using the Model-View-Controller (MVC) pattern with a template engine like EJS.
Using the native MongoClient instead of an ODM like Mongoose means your "Models" act as data-access classes or modules that wrap collection queries.

1. Project Setup & Structure

Initialize your project and install the required dependencies (express, the official mongodb driver, and ejs for server-side views): 
bash
mkdir express-mongo-mvc && cd express-mongo-mvc
npm init -y
npm install express mongodb ejs dotenv
Use code with caution.
Organize your files into the following directory structure:
Show Code
Download diagram SVG

2. Database Configuration (config/db.js)

Create a reusable connection module so your app maintains a single connection pool across all requests.
javascript
const { MongoClient } = require('mongodb');
require('dotenv').config();

const uri = process.env.MONGO_URI || 'mongodb://localhost:27017';
const client = new MongoClient(uri);

let db;

async function connectDB() {
  if (db) return db;
  await client.connect();
  db = client.db('mvc_demo'); // Replace with your database name
  console.log('Connected to MongoDB');
  return db;
}

function getDB() {
  if (!db) throw new Error('Database not initialized. Call connectDB first.');
  return db;
}

module.exports = { connectDB, getDB };
Use code with caution.

3. Model Layer (models/itemModel.js)

With native MongoClient, models encapsulate CRUD operations and data validation for a specific MongoDB collection. 
javascript
const { ObjectId } = require('mongodb');
const { getDB } = require('../config/db');

class ItemModel {
  static collection() {
    return getDB().collection('items');
  }

  static async findAll() {
    return await this.collection().find({}).toArray();
  }

  static async findById(id) {
    return await this.collection().findOne({ _id: new ObjectId(id) });
  }

  static async create(data) {
    const newItem = {
      name: data.name,
      description: data.description || '',
      createdAt: new Date(),
    };
    const result = await this.collection().insertOne(newItem);
    return { _id: result.insertedId, ...newItem };
  }

  static async deleteById(id) {
    return await this.collection().deleteOne({ _id: new ObjectId(id) });
  }
}

module.exports = ItemModel;
Use code with caution.

4. Controller Layer (controllers/itemController.js)

The controller connects your models to both your HTML views and your JSON REST endpoints. 
javascript
const ItemModel = require('../models/itemModel');

// Render HTML View
exports.renderHomePage = async (req, res) => {
  try {
    const items = await ItemModel.findAll();
    res.render('index', { items });
  } catch (err) {
    res.status(500).send('Error loading page');
  }
};

// REST API: GET /api/items
exports.getItems = async (req, res) => {
  try {
    const items = await ItemModel.findAll();
    res.status(200).json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// REST API: POST /api/items
exports.createItem = async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ error: 'Name is required' });
    }
    const created = await ItemModel.create(req.body);
    
    // If submitted via HTML form, redirect back to view; otherwise return JSON
    if (req.headers.accept?.includes('text/html')) {
      return res.redirect('/');
    }
    res.status(201).json(created);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// REST API: DELETE /api/items/:id
exports.deleteItem = async (req, res) => {
  try {
    await ItemModel.deleteById(req.params.id);
    res.status(200).json({ message: 'Item deleted' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
Use code with caution.

5. View Layer (views/index.ejs)

Create a simple EJS template that displays items from the database and submits new items to your REST endpoint.
html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>Express + MongoClient MVC</title>
</head>
<body>
  <h1>Items</h1>

  <!-- Form posts directly to the REST API -->
  <form action="/api/items" method="POST">
    <input type="text" name="name" placeholder="Item name" required />
    <input type="text" name="description" placeholder="Description" />
    <button type="submit">Add Item</button>
  </form>

  <ul>
    <% items.forEach(item => { %>
      <li>
        <strong><%= item.name %></strong>: <%= item.description %>
      </li>
    <% }) %>
  </ul>
</body>
</html>
Use code with caution.

6. Routes & Server Entry Point (routes/itemRoutes.js & app.js)

routes/itemRoutes.js separates web view routes from /api JSON routes:
javascript
const express = require('express');
const router = express.Router();
const itemController = require('../controllers/itemController');

// View Routes
router.get('/', itemController.renderHomePage);

// REST API Routes
router.get('/api/items', itemController.getItems);
router.post('/api/items', itemController.createItem);
router.delete('/api/items/:id', itemController.deleteItem);

module.exports = router;
Use code with caution.
app.js configures middleware, sets EJS as the view engine, connects to MongoDB, and starts the server: 
javascript
const express = require('express');
const path = require('path');
const { connectDB } = require('./config/db');
const itemRoutes = require('./routes/itemRoutes');

const app = express();
const PORT = process.env.PORT || 3000;

// View engine setup
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Middleware to parse JSON and HTML form payloads
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/', itemRoutes);

// Connect to MongoDB before accepting requests
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error('Failed to connect to MongoDB:', err);
    process.exit(1);
  });
Use code with caution.
If you'd like to expand this boilerplate, let me know:
• Template engine preference (e.g., Pug, Handlebars, or React/Next.js frontend instead of EJS)
• Additional features (such as schema validation with MongoDB's $jsonSchema, user authentication, or PUT/PATCH update endpoints)



#mvc

Model-View-Controller (MVC) in Express.js is a design pattern that separates your application into three core parts: data management (Model), user interface (View), and request handling logic (Controller). 

Because Express.js is an unopinionated framework, it does not enforce a strict folder structure. Implementing MVC keeps your codebase clean, scalable, and easy to maintain as it grows. 
How the MVC Components Work

• Model. Handles data, database schemas, and business rules. 

• View. Renders the user interface (such as HTML templates using EJS or Pug). (Note: If you are building a pure REST API, the "View" is simply the JSON response sent back to the client.) 

• Controller. Acts as the middleman that processes incoming requests, interacts with the Model to fetch or update data, and sends the result to the View. [1] 

• Routes. Maps specific URL endpoints (like /users) to the corresponding functions inside your Controller.

Complete Express MVC Example

Below is a working, runnable example of a basic user-listing app using Express and EJS for views. 


1. Folder Structure

Organize your project directory like this: 
Show Code
Download diagram SVG

2. Setup Commands

Initialize the project and install Express and EJS:
bash
mkdir express-mvc-app && cd express-mvc-app
npm init -y
npm install express ejs
Use code with caution.

3. Model (models/userModel.js)

In a real app, this file uses Mongoose or Sequelize to talk to a database. Here, it simulates a database with an array. 
javascript
// Simulated database
const users = [
  { id: 1, name: 'Aarav Sharma', role: 'Developer' },
  { id: 2, name: 'Priya Patel', role: 'Designer' }
];

class UserModel {
  static getAllUsers() {
    return users;
  }

  static addUser(name, role) {
    const newUser = { id: users.length + 1, name, role };
    users.push(newUser);
    return newUser;
  }
}

module.exports = UserModel;
Use code with caution.

4. Controller (controllers/userController.js)

The controller pulls data from the model and tells Express which view to render. 
javascript
const UserModel = require('../models/userModel');

exports.getUsersPage = (req, res) => {
  const allUsers = UserModel.getAllUsers();
  // Pass data to the 'users.ejs' view
  res.render('users', { users: allUsers });
};

exports.createUser = (req, res) => {
  const { name, role } = req.body;
  if (name && role) {
    UserModel.addUser(name, role);
  }
  res.redirect('/users');
};
Use code with caution.

5. View (views/users.ejs)

This template displays the data passed down by the controller.
html
<!DOCTYPE html>
<html>
<head>
  <title>Express MVC Users</title>
</head>
<body>
  <h1>Team Members</h1>
  <ul>
    <% users.forEach(user => { %>
      <li><strong><%= user.name %></strong> - <%= user.role %></li>
    <% }) %>
  </ul>

  <h2>Add New Member</h2>
  <form action="/users" method="POST">
    <input type="text" name="name" placeholder="Name" required />
    <input type="text" name="role" placeholder="Role" required />
    <button type="submit">Add User</button>
  </form>
</body>
</html>
Use code with caution.

6. Routes (routes/userRoutes.js)

Connects URL paths and HTTP methods to controller functions. 

javascript
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.getUsersPage);
router.post('/', userController.createUser);

module.exports = router;
Use code with caution.

7. Entry Point (app.js)

Configures the Express server, view engine, middleware, and base routes. 
javascript
const express = require('express');
const app = express();
const userRoutes = require('./routes/userRoutes');

// Set EJS as the templating engine
app.set('view engine', 'ejs');

// Middleware to parse form submissions
app.use(express.urlencoded({ extended: true }));

// Mount routes
app.use('/users', userRoutes);

// Redirect root to /users
app.get('/', (req, res) => res.redirect('/users'));

const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
Use code with caution.
Run node app.js and visit http://localhost:3000 in your browser to see the MVC flow in action. 

If you'd like to expand this example, let me know:
• Project type (JSON REST API vs. server-rendered web app)
• Database (MongoDB/Mongoose, PostgreSQL/Sequelize, etc.)
I can adapt the Model and Controller code to match your exact tech stack.




EJS (Embedded JavaScript) is a server-side template engine for Express.js that generates dynamic HTML by embedding JavaScript directly inside HTML templates.
Here is a complete, step-by-step example showing how to set up and render an EJS template in Express.

1. Project Setup & Installation

Initialize a Node.js project and install both express and ejs:
bash
mkdir express-ejs-demo
cd express-ejs-demo
npm init -y
npm install express ejs
Use code with caution.
Create the following folder structure (Express looks inside a views directory by default):
Show Code
Download diagram SVG

2. Configure Express (app.js)

Set view engine to 'ejs' and use res.render() to pass data from your route to the template.
javascript
const express = require('express');
const path = require('path');
const app = express();

// 1. Set EJS as the templating engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// 2. Define a route that passes data to the EJS template
app.get('/', (req, res) => {
  const userData = {
    username: 'Aarav',
    isAdmin: true,
    tasks: ['Set up Express', 'Configure EJS', 'Build dynamic pages']
  };

  // Renders views/index.ejs and injects userData
  res.render('index', userData);
});

app.listen(3000, () => {
  console.log('Server running on http://localhost:3000');
});
Use code with caution.

3. Create Reusable Partials (views/partials/header.ejs)

Partials allow you to reuse common layout components like navbars or headers across multiple pages.
html
<header>
  <h2>My Express + EJS App</h2>
  <hr>
</header>
Use code with caution.

4. Create the Main Template (views/index.ejs)

Use EJS tags to include partials, run conditionals, loop through arrays, and output variables.
html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <title>EJS Example</title>
</head>
<body>
  <!-- Include a partial (unescaped HTML output) -->
  <%- include('partials/header') %>

  <!-- Output escaped variable value -->
  <h1>Welcome, <%= username %>!</h1>

  <!-- Conditional logic (control flow) -->
  <% if (isAdmin) { %>
    <p>Status: <strong>Administrator</strong></p>
  <% } else { %>
    <p>Status: Standard User</p>
  <% } %>

  <!-- Looping over an array -->
  <h3>Today's Tasks:</h3>
  <ul>
    <% tasks.forEach(function(task) { %>
      <li><%= task %></li>
    <% }); %>
  </ul>
</body>
</html>
Use code with caution.

5. Run the Application

Start the server with node app.js and visit http://localhost:3000 in your browser.

Common EJS Tags Reference

• <%= value %>: Outputs the value into the template (HTML-escaped to prevent XSS).
• <%- value %>: Outputs the unescaped value (used for raw HTML or include()).
• <% code %>: Executes JavaScript control flow (like if statements and forEach loops) without outputting anything.
• <%# comment %>: Adds a comment that is not executed or rendered in the final HTML.
For more configuration options, see the official Express.js template engine guide and the EJS documentation.
Are you trying to build a specific feature—such as form handling, layouts, or connecting a database—so I can show you a tailored example?





Using the the Express, EJS, and MVC (Model-View-Controller) together is a classic, structured pattern for building server-side web applications in Node.js. 
In this setup, Express acts as the web framework handling HTTP requests and routing, EJS serves as the templating engine to render dynamic HTML, and MVC organizes the codebase by separating data, user interface, and application logic. 
How the Pieces Fit Together

• Model (models/). Manages your data, database schemas (e.g., Mongoose or SQL), and business rules. It fetches or saves data without knowing anything about the user interface. [
• View (views/). Uses EJS (Embedded JavaScript) files (.ejs) to generate the HTML sent to the browser. Views receive variables from the controller and inject them into HTML using tags like <%= variable %>. [
• Controller (controllers/). Acts as the middleman. When a user visits a URL, the controller processes the request, asks the Model for data, and passes that data to the View using res.render().

Standard Folder Structure

A clean Express + EJS + MVC project typically looks like this:

Show Code
Download diagram SVG

Minimal Working Example

1. app.js (Configure Express & EJS)
javascript
const express = require('express');
const userRoutes = require('./routes/userRoutes');

const app = express();

// Set EJS as the view engine
app.set('view engine', 'ejs');
app.use(express.urlencoded({ extended: true }));

// Use routes
app.use('/users', userRoutes);

app.listen(3000, () => console.log('Server running on port 3000'));
Use code with caution.
2. models/User.js (Data Layer)
javascript
// Simulated database data
const users = [
  { id: 1, name: 'Aarav' },
  { id: 2, name: 'Priya' }
];

exports.getAllUsers = () => users;
Use code with caution.
3. controllers/userController.js (Logic Layer)
javascript
const User = require('../models/User');

exports.listUsers = (req, res) => {
  const allUsers = User.getAllUsers();
  // Renders views/users.ejs and passes the 'users' array
  res.render('users', { users: allUsers });
};
Use code with caution.
4. routes/userRoutes.js (Routing Layer)
javascript
const express = require('express');
const router = express.Router();
const userController = require('../controllers/userController');

router.get('/', userController.listUsers);

module.exports = router;
Use code with caution.
5. views/users.ejs (Presentation Layer)
html
<!DOCTYPE html>
<html>
<head><title>Users</title></head>
<body>
  <h1>User List</h1>
  <ul>
    <% users.forEach(user => { %>
      <li><%= user.name %></li>
    <% }) %>
  </ul>
</body>
</html>
Use code with caution.
Are you looking to build a specific feature (like CRUD operations or authentication), or would you like to connect this setup to a database like MongoDB or PostgreSQL?
