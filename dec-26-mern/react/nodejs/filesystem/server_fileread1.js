var http = require('http')
const fs = require('fs')

http.createServer((req, res) => {
    res.writeHead(200, { 'Content-Type': 'text/html' })
    res.write("<h2>file read async way program</h2>")
    fs.readFile('../employee.js', (err, data) => {

        if (err) {
            if (err.code == "ENOENT") {
                res.write('file not present')
            }
        }
        else {
            res.write("<div style='color:blue;border:solid;padding:10pt'>" + data.toString() + "</div>")
        }
        res.end('<br>end of file reading')
    })
}
).listen(4000)


