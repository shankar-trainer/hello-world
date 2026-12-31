const fs=require('fs')

fs.unlink("welcome.txt",(err)=>{
    if(err){
        console.log(err)
    }
    console.log('file deleted  ')
})

fs.readFile("hello",(err,data)=>{
    if(err){
        console.error(err)
    }
    console.log(data.toString())
})