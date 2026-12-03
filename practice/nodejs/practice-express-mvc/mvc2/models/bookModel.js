const books=require("../data/book")

// console.log(books)

exports.getAllBooks=(req,resp)=>{
	// return resp.json(books.getAllBooks());
	return books;
}