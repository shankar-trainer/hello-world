const { write } = require('fs');
var http = require('http')


const user = {
    name: "amit",
    age: 28,
    city: "delhi"
  };
  
  const entries = Object.entries(user);
  console.log(entries);
  

http.createServer((req, resp) => {
    resp.writeHead(200, { 'Content-Type': 'text/html' })

    for ([k,v] of entries){
        resp.write(k+" "+v+"<p>")
   }
 
    resp.write(JSON.stringify(req.headers))
    resp.write("<ol>")

    for (const [key, value] of Object.entries(req.headers)) {
        resp.write(`<li><strong>${key}</strong>: ${value}</li>`)
    }

    resp.write("</ol>")

     Object.entries

    resp.end()

}).listen(3000)