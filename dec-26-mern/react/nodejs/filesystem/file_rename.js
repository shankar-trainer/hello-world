const fs=require('fs')

fs.rename("hello.txt","welcome.txt",(err)=>{
    if(err){
        console.log(err)
    }
    console.log('file renamed ')
})
