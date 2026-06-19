import { useEffect, useState } from "react";
import type { InitialValues, onChangeArgs, Product } from "../interface";

interface UseProductArgs {
  product: Product;
  onChange?: (args: onChangeArgs) => void;
  value?: number;
  initialValues?: InitialValues;
  maxCount?: number;
}

export const useCounter = ({
  onChange,
  product,
  value,
  maxCount,
  initialValues,
}: UseProductArgs) => {
  const isControlled = value !== undefined;

  const [counter, setCounter] = useState<number>(
    initialValues?.count ?? value ?? 0,
  );

  const currentCounter = isControlled ? value : counter;

  const currentMaxCount = maxCount ?? initialValues?.maxCount;

  const isMaxCountReached =
    currentMaxCount !== undefined && currentCounter >= currentMaxCount;

  const increasyBy = (changeBy: number) => {
    let newValue = Math.max(currentCounter + changeBy, 0);

    if (currentMaxCount !== undefined) {
      newValue = Math.min(newValue, currentMaxCount);
    }

    if (!isControlled) {
      setCounter(newValue);
    }

    onChange?.({
      count: newValue,
      product,
    });
  };

  const reset = () => {
    const resetValue = initialValues?.count ?? value ?? 0;

    if (!isControlled) {
      setCounter(resetValue);
    }

    onChange?.({
      count: resetValue,
      product,
    });
  };

  useEffect(() => {
    if (isControlled) {
      setCounter(value);
    }
  }, [isControlled, value]);

  return {
    counter: currentCounter,
    increasyBy,
    reset,
    initialValues,
    maxCount: currentMaxCount,
    isMaxCountReached,
  };
};
