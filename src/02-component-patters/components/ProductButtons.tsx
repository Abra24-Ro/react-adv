import styles from "../styles/styles.module.css";
import { useProductContext } from "../hooks/useProductContext ";

interface PropsButtons {
  className?: string;
  style?: React.CSSProperties;
  maxCount?: number;
}

export const ProductButtons = ({ className, style }: PropsButtons) => {
  const { counter, increasyBy, maxCount } = useProductContext();

  const isMaxCountReached = maxCount !== undefined && counter >= maxCount;

  return (
    <div
      style={style}
      className={`${styles.buttonsContainer} ${className ?? ""}`}
    >
      <button
        disabled={counter === 0}
        onClick={() => increasyBy(-1)}
        className={[styles.button, styles.buttonMinus].join(" ")}
      >
        -
      </button>

      <div className={styles.countLabel}>{counter}</div>

      <button
        disabled={isMaxCountReached}
        className={[styles.button, styles.buttonAdd].join(" ")}
        onClick={() => increasyBy(+1)}
      >
        +
      </button>
    </div>
  );
};
