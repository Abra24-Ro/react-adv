import { useContext } from "react";
import { ProductContext } from "./ProductCard";
import styles from "../styles/styles.module.css";

interface PropsTitle {
  className?: string;
}

export const ProductTitle = ({ className }: PropsTitle) => {
  const { product } = useContext(ProductContext);
  const { title } = product;
  return (
    <span className={`${styles.productDescription} ${className ?? ""}`}>{title}</span>
  );
};
