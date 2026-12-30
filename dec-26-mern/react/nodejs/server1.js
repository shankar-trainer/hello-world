var http = require('http')
var add = require('./addition')

var server1 = http.createServer(function (req, resp) {

    resp.write("<h1>hello world</h1>")
    resp.write("<p>greeting from nodejs</p>")
    resp.write("<p>number1 is "+add.a)
    resp.write("<p>number2 is "+add.b)
    resp.write("<p>sum is "+add.sum)
    resp.end('<br>end of program')
})

server1.listen(5000)
