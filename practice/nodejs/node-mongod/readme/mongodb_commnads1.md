#start 
start "" "c:\\mongodb-win32-x86_64-windows-6.0.30\bin\mongod.exe" --dbpath="C:\data\db"

timeout /t 10


"c:\mongosh-2.10.0-win32-x64\bin\mongosh.exe"

## above for mongodb on window 10

show dbs -- shows all databases

use db -- switch to database that is created or not created then it will create

db.createCollection("student") -- will create collection with name student

show collections -- will show all collectioins


db.student.insertOne({ "name": "ram kumar", "subject": "math", "marks": 45 }); -- insert one document in collection
db.student.insert({ "name": "ram kumar", "subject": "math", "marks": 45 }); -- legacy insert one/many document in collection

db.products.insertMany([
  { name: "Laptop", price: 999 },
  { name: "Mouse", price: 25 }
])


db.student.findOne(); -- find  first/one document in collection with structure

db.student.find() -- will show all documents  with structure

db.collectionInfos() -- show all collection info, structure 

using filter/criteria
db.users.find({ name: "John Doe" }). 
For multiple conditions, combine fields in the filter; use $or to match at least one alternative, such as db.users.find({ $or: [{ status: "active" }, { age: { $gte: 18 } }] }).

Combine conditions
Put multiple fields in the filter to require both conditions:

db.users.find({ status: "active", age: { $gte: 18 } })
This matches documents with an active status and an age of at least 18.

Match alternative conditions
Use $or when a document may satisfy either condition:

db.users.find({
  $or: [
    { status: "active" },
    { age: { $gte: 18 } }
  ]
})
This returns documents where the status is active or the age is 18 or older.

Common comparison operators
Operator	Meaning	Example
$eq	Equals	{ age: { $eq: 18 } }
$ne	Does not equal	{ status: { $ne: "inactive" } }
$gt / $gte	Greater than / greater than or equal to	{ age: { $gte: 18 } }
$lt / $lte	Less than / less than or equal to	{ age: { $lt: 65 } }
$in	Matches any value in a list	{ status: { $in: ["active", "pending"] } }


