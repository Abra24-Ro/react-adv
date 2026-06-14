import type { FC, ReactNode } from "react";
import type { ProductButtons } from "../components/ProductButtons";
import type { ProductImage } from "../components/ProductImage";
import type { ProductTitle } from "../components/ProductTitle";

export interface Product {
  id: string;
  title: string;
  img?: string;
}

export interface Props {
  product: Product;
  children?: ReactNode;
}

export interface ProductContextProps {
  counter: number;
  increasyBy: (value: number) => void;
  product: Product;
}


export interface ProductCardComponent extends FC<Props> {
  Image: typeof ProductImage;
  Title: typeof ProductTitle;
  Buttons: typeof ProductButtons;
}
