var express=require('express')
var app=express()
var port=3000
app.get("/",(req,resp)=>{
    
    resp.write("hello world")
    resp.end()
})

app.get('/name/:uname',(req,resp)=>{
    resp.send('your name is '+req.params.uname)
})

// app.listen(port)
app.listen(port,()=>{
    console.log('running on port ',port)
})