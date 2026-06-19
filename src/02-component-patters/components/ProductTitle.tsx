import styles from "../styles/styles.module.css";
import { useProductContext } from "../hooks/useProductContext ";

interface PropsTitle {
  className?: string;
}

export const ProductTitle = ({ className }: PropsTitle) => {
  const { product } = useProductContext();
  const { title } = product;
  return (
    <span className={`${styles.productDescription} ${className ?? ""}`}>
      {title}
    </span>
  );
};
