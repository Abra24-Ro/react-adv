import { useState } from "react";

export const useCounter = () => {
  const [counter, setCounter] = useState(0);

  const increasyBy = (value: number) =>
    setCounter((prev) => Math.max(prev + value, 0));

  return {
    increasyBy,
    counter,
  };
};
