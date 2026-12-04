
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
