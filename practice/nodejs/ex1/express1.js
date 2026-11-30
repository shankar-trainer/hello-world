var express=require('express')
var app=express()
app.get("/",(req,resp)=>{

    resp.write('hello world by the root ')
  //  resp.end()

})

app.get("/name/:user",(req,resp)=>{
    resp.set('Content-type','text/html')
    resp.status(200)
    resp.write('hello user   '+req.params.user)
    console.log('hello user   '+req.params.user)
//    resp.end()
})
// app.listen(3000)