import React, { useRef, useState } from "react";

function State_Ref() {
 const [count, setCount] = useState(0);
  const refCount = useRef(0);

  return (
    <div>
      <h3>State: {count}</h3>
      <button onClick={() => setCount(count + 1)}>
        Update State
      </button>

      <h3>Ref: {refCount.current}</h3>
      <button
        onClick={() => {
          //   refCount.current++; // this will not increment
          refCount.current += 1;
          console.log(refCount.current);
        }}>
        Update Ref
      </button>

    </div>
  );
}
export default State_Ref