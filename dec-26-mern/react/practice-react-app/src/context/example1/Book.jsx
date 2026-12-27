import { useContext } from "react"
import { BookContext } from "./BookContext"

export const Book=()=>{
   const mybook1= useContext(BookContext)

   return(
    <div>
    Book is {mybook1}
    </div>
   )
}