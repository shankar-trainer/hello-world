var http=require('http')
var fs=require('fs')

send404=(resp)=>{

 resp.writeHead(404,{'Content-type':'text/plain'})
 resp.write('error 4040 resource not found')
 resp.end()

}

var server=http.createServer((req,resp)=>{

    if(req.method=='GET' && req.url=='/'){
        resp.writeHead(200,{'content-type':'text/html'})
        fs.createReadStream('./hello.txt').pipe(resp)
    }
    else {
        send404(resp)
    }

}).listen(1000)

