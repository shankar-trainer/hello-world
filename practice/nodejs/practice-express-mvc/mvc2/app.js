var express=require('express')
var app=express()


 const bookRoutes=require('./routes/bookRoutes')

 app.use(express.json())
 
 app.use("/api/books",bookRoutes)

 app.use("/",(req,resp)=>{
    resp.send("book rest running")
 })

 app.listen(3000)

 //data-->model->controller-routes->app.js