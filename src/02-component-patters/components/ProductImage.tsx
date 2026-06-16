import { useContext } from "react";
import noImage from "../assets/no-image.jpg";
import styles from "../styles/styles.module.css";
import { ProductContext } from "./ProductCard";

interface PropsImage {
  className?: string;
}

export const ProductImage = ({ className }: PropsImage) => {
  const { product } = useContext(ProductContext);
  const { img, title } = product;

  return (
    <img
      className={`${styles.productImg} ${className ?? ""} `}
      src={img || noImage}
      alt={title}
    />
  );
};
