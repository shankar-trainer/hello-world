const fs=require('fs')

fs.open('hello1.txt','r+',(err,fd)=>{
   if(err){
        if(err.errno== -4058){
            console.log('file not present ')
        }        
      //return console.log(err) 
      }
 else {
    console.log('file opened successfully '+fd)
 }
})
