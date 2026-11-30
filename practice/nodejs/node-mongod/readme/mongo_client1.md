Here is a simple example of how to insert and find records in MongoDB using Node.js with the official MongoDB driver.

## 1. Install MongoDB package

bash

```bash
npm install mongodb
```

## 2. Connect to MongoDB

Create a file named `app.js`.

javascript

```javascript
const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';

const client = new MongoClient(url);

async function main() {
    try {
        await client.connect();
        console.log('Connected to MongoDB');

        const db = client.db('myDatabase');
        const collection = db.collection('users');

        // Insert and find examples go here

    } catch (error) {
        console.error(error);
    } finally {
        await client.close();
    }
}

main();
```

## 3. Insert a single record

javascript

```javascript
const result = await collection.insertOne({
    name: 'Rahul',
    email: 'rahul@gmail.com',
    age: 25
});

console.log('Inserted ID:', result.insertedId);
```

## 4. Find a single record

javascript

```javascript
const user = await collection.findOne({
    email: 'rahul@gmail.com'
});

console.log(user);
```

## 5. Find multiple records

javascript

```javascript
const users = await collection.find({
    age: 25
}).toArray();

console.log(users);
```

## 6. Insert multiple records

javascript

```javascript
const result = await collection.insertMany([
    {
        name: 'Amit',
        age: 26
    },
    {
        name: 'Priya',
        age: 24
    },
    {
        name: 'Ravi',
        age: 28
    }
]);

console.log(result.insertedIds);
```

## 7. Complete working example

javascript

```javascript

const { MongoClient } = require('mongodb');

const client = new MongoClient(
    'mongodb://127.0.0.1:27017'
);

async function main() {
    try {
        await client.connect();

        const db = client.db('myDatabase');
        const users = db.collection('users');

        // INSERT
        const insertResult = await users.insertOne({
            name: 'Rahul',
            email: 'rahul@gmail.com',
            age: 25
        });

        console.log('Inserted:', insertResult.insertedId);

        // FIND ONE
        const user = await users.findOne({
            email: 'rahul@gmail.com'
        });

        console.log('Found user:', user);

        // FIND ALL
        const allUsers = await users.find({}).toArray();

        console.log('All users:', allUsers);

    } catch (error) {
        console.error('Error:', error);
    } finally {
        await client.close();
    }
}

main();
```

## 8. Other useful MongoDB queries

| Operation | Code |
| --- | --- |
| Find all | `collection.find({}).toArray()` |
| Find by ID | `collection.findOne({_id: ObjectId(id)})` |
| Find by name | `collection.findOne({name: 'Rahul'})` |
| Find age greater than 25 | `collection.find({age: {$gt: 25}}).toArray()` |
| Update record | `collection.updateOne({name: 'Rahul'}, {$set: {age: 26}})` |
| Delete record | `collection.deleteOne({name: 'Rahul'})` |

Note: To use `ObjectId`, import it:

javascript

```javascript
const { MongoClient, ObjectId } = require('mongodb');
```

I can also show you how to build a complete Node.js + Express + MongoDB CRUD API (Insert, Find, Update, Delete).