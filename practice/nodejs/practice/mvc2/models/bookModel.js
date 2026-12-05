const books=require("../data/book")

console.log('book model ',books)

exports.getAllBooks=()=>{
	 return books;
}