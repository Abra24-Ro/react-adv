import noImage from "../assets/no-image.jpg";
import styles from "../styles/styles.module.css";

import { useProductContext } from "../hooks/useProductContext ";

interface PropsImage {
  className?: string;
}

export const ProductImage = ({ className }: PropsImage) => {
const { product} = useProductContext();
  const { img, title } = product;

  return (
    <img
      className={`${styles.productImg} ${className ?? ""} `}
      src={img || noImage}
      alt={title}
    />
  );
};
