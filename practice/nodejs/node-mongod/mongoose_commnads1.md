#start 
start "" "c:\\mongodb-win32-x86_64-windows-6.0.30\bin\mongod.exe" --dbpath="C:\data\db"

timeout /t 10


"c:\mongosh-2.10.0-win32-x64\bin\mongosh.exe"

## above for mongodb on window 10

show dbs -- shows all databases

use db -- switch to database that is created or not created then it will create

db.createCollection("student") -- will create collection with name student

show collections -- will show all collectioins


db.student.insertOne({ "name": "ram kumar", "subject": "math", "marks": 45 }); -- create one document in collection
db.student.findOne(); -- find  first/one document in collection with structure

db.student.find() -- will show all documents  with structure

db.collectionInfos() -- show all collection info, structure 



