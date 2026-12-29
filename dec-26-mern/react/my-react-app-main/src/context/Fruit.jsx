import { useContext } from "react"
import { FruitContext } from "./FruitContext"

export const Fruit=()=>{
   const fruit=useContext(FruitContext)
   return(
    <>
     My Fruit is {fruit}
    </>
   )

}