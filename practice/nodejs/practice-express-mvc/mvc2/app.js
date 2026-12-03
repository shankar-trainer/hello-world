var express=require('express')
var app=express()


 const bookRoutes=require('./routes/bookRoutes')

 app.use(express.json())
 
 app.use("/api/books",bookRoutes)

 app.listen(3000)