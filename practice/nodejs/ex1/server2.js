var http = require('http')
var fs = require('fs')
m
var send404 = (resp) => {
    resp.writeHead(404, {'Content-Type': 'text/plain'})
    resp.write('error 404 resource not found')
    resp.end()
}

var server = http.createServer((req, resp) => {
    if (req.method == 'GET' && req.url == '/') {
        var stream = fs.createReadStream('./hello.txt')

        // Handle errors if the file doesn't exist or can't be read
        stream.on('error', (err) => {
            //resp.writeHead(500, {'Content-Type': 'text/plain'})
            resp.end('500 Internal Server Error: File could not be read')
        })

        resp.writeHead(200, {'Content-Type': 'text/html'})
        stream.pipe(resp)
    } else {
        send404(resp)
    }
}).listen(1000)