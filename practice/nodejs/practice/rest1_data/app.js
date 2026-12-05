const express=require('express')
var app=express()

const port=3000
app.use(express.json())

var student=require('./data/studentdata')

app.get("/",(req,resp)=>{
  resp.send("hello world")
})

app.get("/stud",(req,resp)=>{
   console.log(student)
 return  resp.json(student)
})

// app.listen(3000,()=>{
app.listen(port,()=>{
  console.log("running on port "+port)
})
