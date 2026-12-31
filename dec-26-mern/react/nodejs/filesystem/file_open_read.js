const fs = require('fs')

fs.open('hello.txt', 'r+', (err, fd) => {
   if (err) {
      if (err.errno == -4058) {
         console.log('file not present ')
      }
      //return console.log(err) 
   }
   else {
      console.log('file opened successfully ' + fd)
      buf = new Buffer(1024)
      fs.read(fd, buf, 0, buf.length, 0, (err, bytes) => {
         if (err) {
            console.log(err)
         }
         console.log("bytes read is " + bytes)
      })
   }
})
