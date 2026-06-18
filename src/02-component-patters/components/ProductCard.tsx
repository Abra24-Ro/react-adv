import styles from "../styles/styles.module.css";
import { createContext, type ReactNode, type CSSProperties } from "react";
import { useCounter } from "../hooks/useCounter";
import type { onChangeArgs, Product, ProductContextProps } from "../interface";

export interface Props {
  product: Product;
  children?: ReactNode;
  className?: string;
  style?: CSSProperties;
  onChange?: (args: onChangeArgs) => void;
  value?:number
}

export const ProductContext = createContext({} as ProductContextProps);

const { Provider } = ProductContext;

export const ProductCard = ({
  children,
  product,
  className,
  style,
  onChange,
  value
}: Props) => {
  const { counter, increasyBy } = useCounter({ onChange, product,value });

  return (
    <Provider
      value={{
        counter,
        increasyBy,
        product,
      }}
    >
      <div style={style} className={`${styles.productCard} ${className ?? ""}`}>
        {children}

        {/* <ProductImage img={product.img} title={product.title} />

      <ProductTitle title={product.title} />
      <ProductButtons increasyBy={increasyBy} counter={counter} /> */}
      </div>
    </Provider>
  );
};
