var http=require('http')
var server=http.createServer((req,resp)=>{
    resp.setHeader("Content-Type","text/html")
    resp.write("hello world")
    resp.write("<p>hello world")
    resp.write("<p>hello world")
    resp.end("<p>hello world")
})


server.listen(1000)


