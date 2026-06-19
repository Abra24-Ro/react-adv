import type { FC } from "react";
import type { ProductButtons } from "../components/ProductButtons";
import type { ProductImage } from "../components/ProductImage";
import type { ProductTitle } from "../components/ProductTitle";
import type { Props as ProductCardProps } from "../components/ProductCard";

export interface Product {
  id: string;
  title: string;
  img?: string;
}

export interface ProductContextProps {
  counter: number;
  increasyBy: (value: number) => void;
  product: Product;
  maxCount?: number;
  isMaxCountReached: boolean;
  reset: () => void;
}

export interface ProductCardComponent extends FC<ProductCardProps> {
  Image: typeof ProductImage;
  Title: typeof ProductTitle;
  Buttons: typeof ProductButtons;
}

export interface onChangeArgs {
  product: Product;
  count: number;
}

export interface ProductInCart extends Product {
  counter: number;
}

export interface InitialValues {
  count?: number;
  maxCount?: number;
}

export interface ProductCartHandlers {
  counter: number;
  isMaxCountReached: boolean;
  product: Product;
  increasyBy: (value: number) => void;
  reset: () => void;
  maxCount?: number;
}