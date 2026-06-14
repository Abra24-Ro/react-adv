import { useContext } from "react";
import noImage from "../assets/no-image.jpg";
import styles from "../styles/styles.module.css";
import { ProductContext } from "./ProductCard";

export const ProductImage = () => {
  const { product } = useContext(ProductContext);
  const { img, title } = product;

  return <img className={styles.productImg} src={img || noImage} alt={title} />;
};
