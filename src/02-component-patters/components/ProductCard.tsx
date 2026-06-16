import styles from "../styles/styles.module.css";
import { createContext, ReactNode } from "react";
import { useCounter } from "../hooks/useCounter";
import { Product, ProductContextProps } from "../interface";

export interface Props {
  product: Product;
  children?: ReactNode;
  className?: string;
  style?: React.CSSProperties;
}

export const ProductContext = createContext({} as ProductContextProps);

const { Provider } = ProductContext;

export const ProductCard = ({ children, product, className, style }: Props) => {
  const { counter, increasyBy } = useCounter();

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
