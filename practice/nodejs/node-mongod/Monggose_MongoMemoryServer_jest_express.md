Below is an example of using MongoMemoryServer with Mongoose in Node.js. MongoMemoryServer starts an in-memory MongoDB instance, so you can test your application without installing or running a real MongoDB server.

## 1\. Install dependencies

bash

```bash
npm install mongoose mongodb-memory-server
```

## 2\. Create MongoDB connection (`db.js`)

javascript

```javascript
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");

let mongoServer;

async function connectDB() {
  try {
    // Start in-memory MongoDB
    mongoServer = await MongoMemoryServer.create();

    const mongoUri = mongoServer.getUri();

    // Connect Mongoose
    await mongoose.connect(mongoUri);

    console.log("Connected to MongoMemoryServer");
  } catch (error) {
    console.error("MongoDB connection error:", error);
    process.exit(1);
  }
}

async function disconnectDB() {
  await mongoose.disconnect();

  if (mongoServer) {
    await mongoServer.stop();
  }

  console.log("MongoDB disconnected");
}

module.exports = { connectDB, disconnectDB };
```

## 3\. Create a Mongoose model (`models/User.js`)

javascript

```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
});

module.exports = mongoose.model("User", userSchema);
```

## 4\. Create application (`app.js`)

javascript

```javascript
const { connectDB, disconnectDB } = require("./db");
const User = require("./models/User");

async function main() {
  try {
    await connectDB();

    // Create user
    const user = await User.create({
      name: "John",
      email: "john@example.com",
    });

    console.log("Created:", user);

    // Find users
    const users = await User.find();

    console.log("Users:", users);

    // Update user
    await User.findByIdAndUpdate(user._id, {
      name: "John Updated",
    });

    // Delete user
    await User.findByIdAndDelete(user._id);

  } catch (error) {
    console.error(error);
  } finally {
    await disconnectDB();
  }
}

main();
```

## 5\. Run application

bash

```bash
node app.js
```

## 6\. Using MongoMemoryServer with Jest

If you are using Jest for unit testing, you can start MongoMemoryServer once before all tests.

Install:

bash

```bash
npm install --save-dev jest
```

Example: `user.test.js`

javascript

```javascript
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const User = require("./models/User");

let mongoServer;

beforeAll(async () => {
  mongoServer = await MongoMemoryServer.create();

  await mongoose.connect(mongoServer.getUri());
});

afterEach(async () => {
  await User.deleteMany({});
});

afterAll(async () => {
  await mongoose.disconnect();
  await mongoServer.stop();
});

describe("User Model", () => {
  test("should create a user", async () => {
    const user = await User.create({
      name: "John",
      email: "john@example.com",
    });

    expect(user.name).toBe("John");
    expect(user.email).toBe("john@example.com");
  });

  test("should find a user", async () => {
    await User.create({
      name: "Alice",
      email: "alice@example.com",
    });

    const user = await User.findOne({
      email: "alice@example.com",
    });

    expect(user).not.toBeNull();
    expect(user.name).toBe("Alice");
  });
});
```

## Important points

- `MongoMemoryServer.create()` starts a temporary MongoDB server.
- `getUri()` returns its MongoDB connection URL.
- `mongoose.connect()` connects Mongoose to the in-memory database.
- `mongoServer.stop()` stops the temporary MongoDB server.
- Data is temporary and normally disappears when the server stops.
- Each test suite can use its own isolated in-memory database.

Recommendation: Use MongoMemoryServer with Jest for integration testing of Express.js APIs, Mongoose models, CRUD operations, and database validation without requiring a real MongoDB installation.





==============================================================

You can use Mongoose + MongoDB Memory Server + Express + Jest + Supertest to build and test CRUD APIs without running an actual MongoDB server.

MongoDB Memory Server starts a temporary, in-memory MongoDB instance for your Jest tests.

Below is a complete working example using a `User` CRUD API.

## 1\. Install dependencies

bash

```bash
npm init -y

npm install express mongoose

npm install --save-dev jest supertest mongodb-memory-server
```

## 2\. Project structure

text

```text
mongoose-jest-crud/
│
├── src/
│   ├── models/
│   │   └── User.js
│   ├── controllers/
│   │   └── userController.js
│   ├── routes/
│   │   └── userRoutes.js
│   └── app.js
│
├── tests/
│   └── user.test.js
│
├── server.js
└── package.json
```

## 3\. Create Mongoose model

src/models/User.js

javascript

```javascript
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
    },
    email: {
      type: String,
      required: true,
      unique: true,
    },
    age: {
      type: Number,
    },
  },
  {
    timestamps: true,
  }
);

module.exports = mongoose.model("User", userSchema);
```

## 4\. Create CRUD controller

src/controllers/userController.js

javascript

```javascript
const User = require("../models/User");

// CREATE
exports.createUser = async (req, res) => {
  try {
    const user = await User.create(req.body);

    res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// READ ALL
exports.getUsers = async (req, res) => {
  try {
    const users = await User.find();

    res.status(200).json({
      success: true,
      data: users,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

// READ SINGLE
exports.getUserById = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// UPDATE
exports.updateUser = async (req, res) => {
  try {
    const user = await User.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      data: user,
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};

// DELETE
exports.deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found",
      });
    }

    res.status(200).json({
      success: true,
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
```

## 5\. Create routes

src/routes/userRoutes.js

javascript

```javascript
const express = require("express");

const {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser,
} = require("../controllers/userController");

const router = express.Router();

router.post("/", createUser);
router.get("/", getUsers);
router.get("/:id", getUserById);
router.put("/:id", updateUser);
router.delete("/:id", deleteUser);

module.exports = router;
```

## 6\. Create Express app

src/app.js

javascript

```javascript
const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.use("/api/users", userRoutes);

module.exports = app;
```

## 7\. Create server

server.js

javascript

```javascript
const mongoose = require("mongoose");
const app = require("./src/app");

const PORT = 5000;

mongoose
  .connect("mongodb://127.0.0.1:27017/crud-db")
  .then(() => {
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  })
  .catch((error) => {
    console.error(error);
  });
```

This server uses your actual MongoDB connection. Jest will use MongoDB Memory Server instead.

## 8\. Configure Jest

Update `package.json`:

json

```json
{
  "scripts": {
    "start": "node server.js",
    "test": "jest --runInBand"
  }
}
```

`--runInBand` runs tests sequentially, which is useful when sharing a database connection.

## 9\. Write Jest CRUD tests

This is the most important part.

tests/user.test.js

javascript

```javascript
const mongoose = require("mongoose");
const { MongoMemoryServer } = require("mongodb-memory-server");
const request = require("supertest");

const app = require("../src/app");
const User = require("../src/models/User");

let mongoServer;

beforeAll(async () => {
  // Start in-memory MongoDB
  mongoServer = await MongoMemoryServer.create();

  const mongoUri = mongoServer.getUri();

  await mongoose.connect(mongoUri);
});

afterEach(async () => {
  // Clear database after every test
  await User.deleteMany({});
});

afterAll(async () => {
  // Close database connection
  await mongoose.connection.dropDatabase();
  await mongoose.connection.close();

  // Stop MongoDB Memory Server
  await mongoServer.stop();
});

// CREATE USER
describe("POST /api/users", () => {
  test("should create a new user", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        name: "John",
        email: "john@gmail.com",
        age: 25,
      });

    expect(response.statusCode).toBe(201);

    expect(response.body.success).toBe(true);

    expect(response.body.data.name).toBe("John");

    expect(response.body.data.email).toBe("john@gmail.com");
  });

  test("should fail when required fields are missing", async () => {
    const response = await request(app)
      .post("/api/users")
      .send({
        age: 25,
      });

    expect(response.statusCode).toBe(400);

    expect(response.body.success).toBe(false);
  });
});

// GET ALL USERS
describe("GET /api/users", () => {
  test("should return all users", async () => {
    await User.create([
      {
        name: "John",
        email: "john@gmail.com",
        age: 25,
      },
      {
        name: "Jane",
        email: "jane@gmail.com",
        age: 22,
      },
    ]);

    const response = await request(app)
      .get("/api/users");

    expect(response.statusCode).toBe(200);

    expect(response.body.data).toHaveLength(2);
  });

  test("should return empty array when no users exist", async () => {
    const response = await request(app)
      .get("/api/users");

    expect(response.statusCode).toBe(200);

    expect(response.body.data).toEqual([]);
  });
});

// GET SINGLE USER
describe("GET /api/users/:id", () => {
  test("should return user by ID", async () => {
    const user = await User.create({
      name: "John",
      email: "john@gmail.com",
      age: 25,
    });

    const response = await request(app)
      .get(`/api/users/${user._id}`);

    expect(response.statusCode).toBe(200);

    expect(response.body.data.name).toBe("John");
  });

  test("should return 404 if user does not exist", async () => {
    const id = new mongoose.Types.ObjectId();

    const response = await request(app)
      .get(`/api/users/${id}`);

    expect(response.statusCode).toBe(404);

    expect(response.body.message).toBe("User not found");
  });
});

// UPDATE USER
describe("PUT /api/users/:id", () => {
  test("should update existing user", async () => {
    const user = await User.create({
      name: "John",
      email: "john@gmail.com",
      age: 25,
    });

    const response = await request(app)
      .put(`/api/users/${user._id}`)
      .send({
        name: "John Updated",
        age: 30,
      });

    expect(response.statusCode).toBe(200);

    expect(response.body.data.name).toBe("John Updated");

    expect(response.body.data.age).toBe(30);
  });

  test("should return 404 when user does not exist", async () => {
    const id = new mongoose.Types.ObjectId();

    const response = await request(app)
      .put(`/api/users/${id}`)
      .send({
        name: "Updated",
      });

    expect(response.statusCode).toBe(404);
  });
});

// DELETE USER
describe("DELETE /api/users/:id", () => {
  test("should delete existing user", async () => {
    const user = await User.create({
      name: "John",
      email: "john@gmail.com",
      age: 25,
    });

    const response = await request(app)
      .delete(`/api/users/${user._id}`);

    expect(response.statusCode).toBe(200);

    expect(response.body.message).toBe(
      "User deleted successfully"
    );

    const deletedUser = await User.findById(user._id);

    expect(deletedUser).toBeNull();
  });

  test("should return 404 when user does not exist", async () => {
    const id = new mongoose.Types.ObjectId();

    const response = await request(app)
      .delete(`/api/users/${id}`);

    expect(response.statusCode).toBe(404);
  });
});
```

## 10\. Run tests

bash

```bash
npm test
```

Expected output:

Jest test results

PASS

✓ All CRUD tests passed

POST /api/users – Create user

POST /api/users – Validation

GET /api/users – Get all users

GET /api/users – Empty array

GET /api/users/:id – Get single user

GET /api/users/:id – Not found

PUT /api/users/:id – Update user

PUT /api/users/:id – Not found

DELETE /api/users/:id – Delete user

DELETE /api/users/:id – Not found

Tests

10

Failed

0

Illustrative expected output, not an executed test run.

## 11\. Understand the testing lifecycle

This is how Jest and MongoDB Memory Server work together:

beforeAll()

Start MongoDB Memory Server

Connect Mongoose

Connect to temporary MongoDB URI

Jest + Supertest

Send HTTP requests to Express app

afterEach()

Clear test data

afterAll()

Close Mongoose and stop MongoDB

## 12\. Important concepts

| Package | Responsibility |
| --- | --- |
| Express | Creates REST APIs |
| Mongoose | MongoDB ODM |
| Jest | Runs tests and assertions |
| Supertest | Tests HTTP endpoints |
| MongoDB Memory Server | Creates temporary MongoDB instance |

A few best practices:

1. Never start `app.listen()` inside `app.js`. Export the Express app so Supertest can use it directly.
2. Use `beforeAll()` to initialize the database once.
3. Use `afterEach()` to isolate individual tests.
4. Use `afterAll()` to close database connections and stop the memory server.
5. Test both successful and unsuccessful API responses.
6. Use `runValidators: true` when updating documents.

Note: The first MongoDB Memory Server run may download a MongoDB binary. Subsequent runs can reuse the cached binary.

If you want to take this further, I can show you how to build a production-style Express CRUD project with Jest, MongoDB Memory Server, middleware, centralized error handling, authentication, and 100% CRUD test coverage.


