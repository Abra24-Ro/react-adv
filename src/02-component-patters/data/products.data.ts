import { Product } from "../interface";

const product: Product = {
  id: "1",
  title: "Caffe ron",
  img: "./coffee-mug.png",
};

const product2: Product = {
  id: "2",
  title: "Caffe sin sal",
  img: "./coffe-mug-2.png",
};

export const products: Product[] = [product, product2];