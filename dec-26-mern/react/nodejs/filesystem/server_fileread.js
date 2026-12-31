var http = require('http')
const fs = require('fs')

http.createServer((req, res) => {

    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.write("<h2>file read synch way  program</h2>")
    try {
        var data = fs.readFileSync('hello1.txt')

        res.write("<div style='color:blue;border:solid;padding:10pt'>" + data.toString() + "</div>")
    }
    catch (err) {
        if (err.code == "ENOENT") {
            res.write("file not present")
        }
    }


    res.end('<br>end of file reading')
}).listen(4000)


