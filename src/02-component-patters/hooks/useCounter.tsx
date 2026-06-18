import { useEffect, useRef, useState } from "react";
import { onChangeArgs, Product } from "../interface";

interface useProductArgs {
  product: Product;
  onChange?: (args: onChangeArgs) => void;
  value?: number;
}

export const useCounter = ({
  onChange,
  product,
  value = 0,
}: useProductArgs) => {
  const [counter, setCounter] = useState(value);
  const isControl = useRef(!!onChange)

  const increasyBy = (value: number) => {
   if(isControl.current){
     return onChange!({count:value,product})
   }
    const newValue = Math.max(counter + value, 0);
    setCounter(newValue);

    onChange && onChange({ count: newValue, product });
  };
  useEffect(() => {
    setCounter(value);
  }, [value]);

  return {
    increasyBy,
    counter,
  };
};
