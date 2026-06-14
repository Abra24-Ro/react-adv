import styles from "../styles/styles.module.css";
import { createContext } from "react";
import { useCounter } from "../hooks/useCounter";
import { ProductContextProps, Props } from "../interface";

export const ProductContext = createContext({} as ProductContextProps);

const { Provider } = ProductContext;

export const ProductCard = ({ children, product }: Props) => {
  const { counter, increasyBy } = useCounter();

  return (
    <Provider
      value={{
        counter,
        increasyBy,
        product,
      }}
    >
      <div className={styles.productCard}>
        <h2>ProductCard</h2>

        {children}

        {/* <ProductImage img={product.img} title={product.title} />

      <ProductTitle title={product.title} />
      <ProductButtons increasyBy={increasyBy} counter={counter} /> */}
      </div>
    </Provider>
  );
};
