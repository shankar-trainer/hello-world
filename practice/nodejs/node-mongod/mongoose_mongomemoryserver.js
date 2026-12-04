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

//module.exports = { connectDB, disconnectDB };

//const mongoose = require("mongoose");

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

//module.exports = mongoose.model("User", userSchema);

User=mongoose.model("User", userSchema);


//const { connectDB, disconnectDB } = require("./db");
//const User = require("./models/User");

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
//npm install mongoose mongodb-memory-server