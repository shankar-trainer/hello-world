const express=require('express')
const router=express.Router();

bookController=require('../controller/bookController')

router.get("/",bookController.getBooks)

module.exports=router

