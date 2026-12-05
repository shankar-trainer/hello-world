// const book=require("../models/bookModel")

// exports.getBooks=(req,resp)=>{
//     return resp.json(book.getAllBooks())
// }

const book=require("../models/bookModel")

exports.getBooks=(req,resp)=>{
    return resp.json(book.getAllBooks())
    
}
