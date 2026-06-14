export * from "./ProductImage";
import { ProductCardComponent } from "../interface";
import { ProductButtons } from "./ProductButtons";
import { ProductCard as ProductCardHOC } from "./ProductCard";
import { ProductImage } from "./ProductImage";
import { ProductTitle } from "./ProductTitle";
export * from "./ProductTitle";
export * from "./ProductButtons";

export const ProductCard:ProductCardComponent = Object.assign(ProductCardHOC, {
  Title: ProductTitle,
  Image: ProductImage,
  Buttons: ProductButtons,
  
});



export default ProductCard;