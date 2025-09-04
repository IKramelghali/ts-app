import React, { useState } from "react";

const Counter = () => {
  //  useState avec un type explicite (number)
  const [count, setCount] = useState<number>(0);

  const increment = () => {
    setCount(prevCount => prevCount + 1);
  };
   const decrement = () => {
    setCount(prevCount => prevCount - 1);
  };
  return (
    <div>
      <p>Count : {count}</p>
      <button onClick={increment}>Increment</button>
      <button onClick={decrement}>decrement</button>
    </div>
  );
};

export default Counter;
