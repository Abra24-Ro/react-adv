import { useContext } from "react";
import { ProductContext } from "../components/ProductCard";

export const useProductContext = () => {
  const context = useContext(ProductContext);

  if (!context) {
    throw new Error(
      "ProductCard compound components must be used inside <ProductCard />",
    );
  }

  return context;
};
