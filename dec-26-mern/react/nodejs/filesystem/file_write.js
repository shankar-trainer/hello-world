const fs=require('fs')

// fs.writeFile("hello.txt", "hello world",(err)=>{
fs.appendFile("hello.txt", "\nhello world",(err)=>{
  if(err){
     throw err
  }
  console.log('content added /replaced ')
})

