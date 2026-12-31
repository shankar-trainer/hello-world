
// async way to read file
const fs = require('fs')
fs.readFile("hello1.txt", (err, data) => {
    if (err) {
        // console.error(err)
        // console.error(JSON.stringify(err))
        // console.error(err.code)
        // console.error(err.errno)
        // console.error(err.message)
        if (err.errno == -4058) {
            console.error('file not found')
        }
    }
    else {
        console.log(data.toString())
    }
})


