import { useContext } from "react"
import { FruitContext } from "./FruitContext";

export const MyFruit=()=>{
    const fruit=useContext(FruitContext);
    return(
        <div>
         Fruit is  {fruit}
        </div>
    )
}