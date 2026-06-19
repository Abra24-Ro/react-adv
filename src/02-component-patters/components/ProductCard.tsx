import styles from "../styles/styles.module.css";
import {
  createContext,
  type CSSProperties,
  type ReactNode,
  useMemo,
} from "react";

import { useCounter } from "../hooks/useCounter";

import type {
  InitialValues,
  onChangeArgs,
  Product,
  ProductCartHandlers,
  ProductContextProps,
} from "../interface";

export interface Props {
  product: Product;
  children: (args: ProductCartHandlers) => ReactNode;
  className?: string;
  style?: CSSProperties;
  onChange?: (args: onChangeArgs) => void;
  value?: number;
  initialValues?: InitialValues;
}

export const ProductContext = createContext<ProductContextProps | null>(null);

const { Provider } = ProductContext;

export const ProductCard = ({
  children,
  product,
  className,
  style,
  onChange,
  value,
  initialValues,
}: Props) => {
  const {
    counter,
    increasyBy,
    reset,
    maxCount,
    isMaxCountReached,
  } = useCounter({
    onChange,
    product,
    value,
    initialValues,
  });

  const providerValue = useMemo(
    () => ({
      counter,
      increasyBy,
      product,
      maxCount,
      reset,
      isMaxCountReached,
    }),
    [counter, increasyBy, product, maxCount, reset, isMaxCountReached]
  );

  return (
    <Provider value={providerValue}>
      <div style={style} className={`${styles.productCard} ${className ?? ""}`}>
        {children({
          counter,
          maxCount,
          isMaxCountReached,
          increasyBy,
          reset,
          product,
        })}
      </div>
    </Provider>
  );
};