const fs=require('fs')

fs.stat('file_rename.js',(error,stats)=>{
    if(error){
        console.log(error)
    }
    else{
   console.log('file status is a file '+stats.isFile())
   console.log('file status is a directory '+stats.isDirectory())
   
   console.log(stats.size)
    }
})