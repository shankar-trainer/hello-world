import { useState } from "react";

export const  CustomCounter = (i) => {
    const [count, setCount] = useState(i);
    const increment=()=>setCount(count+1);
    const decrement=()=>setCount(count-1);
    const reset=()=>setCount(0);

    return {count,increment,decrement,reset};
}

//Chat: Disable AI Features