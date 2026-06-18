import { useContext } from "react";
import { ProductContext } from "./ProductCard";
import styles from "../styles/styles.module.css";

interface PropsButtons {
  className?: string;
  style?: React.CSSProperties;
}

export const ProductButtons = ({ className, style }: PropsButtons) => {
  const { increasyBy, counter } = useContext(ProductContext);

  return (
    <div
      style={style}
      className={`${styles.buttonsContainer} ${className ?? ""}`}
    >
      <button
        disabled={counter === 0}
        onClick={() => increasyBy(-1)}
        className={styles.buttonMinus}
      >
        -
      </button>
      <div className={styles.countLabel}>{counter}</div>
      <button className={styles.buttonAdd} onClick={() => increasyBy(+1)}>
        +
      </button>
    </div>
  );
};
