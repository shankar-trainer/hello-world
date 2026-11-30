const {MongoClient} = require('mongodb')
const url = 'mongodb://127.0.0.1:27017';
const client = new MongoClient(url);

async function main() {
    try{
        await client.connect('mongodb://127.0.0.1:27017');
        const db=client.db('mydb1');
        const collection=db.collection('book');
        console.log('Database name:', db.databaseName);
        console.log('Collection name:', collection.collectionName);
         // await collection.insertOne({'_id':10002,'bname':'mongodb for professional','cost':1200});
         // console.log('record added');

        const book1=await collection.findOne();
        console.log('book found ',book1);
        const book=await collection.find().toArray();

        book.forEach((b)=>{
                console.log(b)
        })
        // console.log('all book found ',book);
    }
    catch (e) {
        console.log(e);
    }
    finally {
        await client.close();
    }
}
main();