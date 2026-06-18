import { useState } from "react";
import { Product, ProductInCart } from "../interface";

export const useShoppingCart = () => {
  const [shoppingCart, setShoppingCart] = useState<{
    [key: string]: ProductInCart;
  }>({});

  const onProductCountChange = ({
    count,
    product,
  }: {
    count: number;
    product: Product;
  }) => {
    setShoppingCart((oldShopping) => {
      if (count === 0) {
        const { [product.id]: toDelete, ...rest } = oldShopping;
        return rest;
      }

      return {
        ...oldShopping,
        [product.id]: {
          ...product,
          counter: count,
        },
      };
    });
  };
  return {
    onProductCountChange,
    shoppingCart,
  };
};
