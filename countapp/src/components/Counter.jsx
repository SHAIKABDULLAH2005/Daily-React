import { useState } from "react";
import "./Counter.css";

const Counter = () => {
  const [count, setCount] = useState(0);

  const increment = () => {
    if (count < 10) {
      setCount(count + 1); 
    } else {
      alert("Maximum limit is 10!");
    }
  };

  const decrement = () => {
    if (count > 0) {
      setCount(count - 1);
    } else {
      alert("Minimum limit is 0!");
    }
  };

  return (
    <div className="counter">
      <h2>Counter (0 to 10)</h2>
      <p>{count}</p>
      <button onClick={increment}>+</button>
      <button onClick={decrement}>−</button>
    </div>
  );
};

export default Counter;
