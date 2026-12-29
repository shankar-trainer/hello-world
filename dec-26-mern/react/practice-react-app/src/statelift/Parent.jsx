
import React, { useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  return (
    <div>
      <h2>Parent Component</h2>

      <ChildA count={count} />

      <ChildB
        count={count}
        setCount={setCount}
      />
    </div>
  );
}

function ChildA({ count }) {
  return <h3>Count: {count}</h3>;
}

function ChildB({ count, setCount }) {
  return (
    <button onClick={() => setCount(count + 1)}>
      Increase Count
    </button>
  );
}

export default Parent;