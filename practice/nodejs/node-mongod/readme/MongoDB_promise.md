In MongoDB's official Node.js driver, there is no synchronous version of methods like `connect()`, `findOne()`, `insertOne()`, or `toArray()`.

These methods return Promises, so you must use `async/await` or `.then()`.

However, you can rewrite your code using Promises (`.then()` and `.catch()`) without async/await.

### Your code rewritten without async/await

javascript

```javascript

const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

client.connect()
    .then(() => {
        const db = client.db('mydb1');
        const collection = db.collection('book');

        console.log('Database name:', db.databaseName);
        console.log('Collection name:', collection.collectionName);

        return collection.findOne()
            .then(book1 => {
                console.log('Book found:', book1);

                return collection.find().toArray();
            })
            .then(books => {
                books.forEach(b => {
                    console.log(b);
                });
            });
    })
    .catch(err => {
        console.log(err);
    })
    .finally(() => {
        return client.close();
    });
```

### Difference between the two approaches

| async/await | Promise |
| --- | --- |
| `await client.connect()` | `client.connect().then()` |
| `await collection.findOne()` | `.then()` |
| `try/catch` | `.catch()` |
| `finally` | `.finally()` |

Important: Both approaches are asynchronous. The Promise approach simply avoids writing `async` and `await`.

If you want truly synchronous database operations, the standard MongoDB Node.js driver does not support them.