const express=require('express')
const router=express.Router();

bookController=require('../controller/bookController')

console.log(bookController.getBooks)

 router.get("/",bookController.getBooks) 

// don't  use getBooks()  Because () calls the function immediately, without Express passing req and resp.

// bookController.getBooks -- 

// You pass the function to Express.
// Express calls it when someone sends a GET request.
// Express automatically passes req and res.



// bookController.getBooks is function reference 
// bookController.getBooks() is function execution
module.exports=router

