var http = require('http')
var emp = require('./employee')

http.createServer((req, resp) => {

    resp.writeHead(200,{'Content-type':'text/html'})

    resp.write(JSON.stringify(emp))

    resp.write('<style> table,td,th{border:solid} </style>')


    resp.write('<table>');
    resp.write('<tr><th>Id</th><th>Name</th><th>Salary</th></tr>');

    emp.forEach(e => {
        resp.write(`<tr><td>${e.id}</td><td>${e.name}</td><td>${e.salary}</td></tr>`)

    });

    resp.write('</table>');

    resp.end()
}).listen(3000)