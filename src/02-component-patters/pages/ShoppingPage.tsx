import { ProductCard } from "../components";

import { Product } from "../interface/product.interface";

const product: Product = {
  id: "1",
  title: "Mouse",
  img: "./coffee-mug.png",
};

export const ShoppingPage = () => {
  return (
    <div>
      <h2>Shopping Store</h2>
      <div
        style={{
          display: "flex",
          flexDirection: "row",
          flexWrap: "wrap",
          gap: "5px",
        }}
      >
        <ProductCard product={product}>
          <ProductCard.Image />
          <ProductCard.Title />
          <ProductCard.Buttons />
         
        </ProductCard>
      </div>
    </div>
  );
};
