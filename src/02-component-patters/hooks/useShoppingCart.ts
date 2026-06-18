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
      const productInCart = oldShopping[product.id];

      const newCounter = Math.max((productInCart?.counter || 0) + count, 0);

      if (newCounter === 0) {
        const { [product.id]: toDelete, ...rest } = oldShopping;
        return rest;
      }

      return {
        ...oldShopping,
        [product.id]: {
          ...product,
          counter: newCounter,
        },
      };
    });
  };
  return {
    onProductCountChange,
    shoppingCart,
  };
};
