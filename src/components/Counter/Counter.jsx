import React, { useState } from "react";

const Counter = () => {
  const [counter, setCounter] = useState(0);
  const handlePlusClick = () => {
    setCounter(counter + 1);
  };

  const handleResetClick = () => {
    setCounter(0);
  };

  const handleMinusClick = () => {
    setCounter(counter - 1);
  };

  return (
    <div>
      <h1>{counter}</h1>
      <button onClick={() => handlePlusClick()}> plus </button>
      <button onClick={() => handleResetClick()}> reset </button>
      <button onClick={() => handleMinusClick()}> minus </button>
    </div>
  );
};

export default Counter;
