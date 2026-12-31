// sync way to read file 
const fs = require('fs')
try {
    data = fs.readFileSync('hello1.txt')
    console.log(data.toString())
}

catch (error) {
    // console.log('error is '+error)
    //console.log('error is '+JSON.stringify(error))
    if (error.code == "ENOENT") {
        console.log("file not present")
    }
}
