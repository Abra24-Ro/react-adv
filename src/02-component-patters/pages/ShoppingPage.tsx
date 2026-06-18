import { ProductCard } from "../components";
import "../styles/custom-styles.css";

import { products } from "../data/products.data";
import { useShoppingCart } from "../hooks/useShoppingCart";

export const ShoppingPage = () => {
  const { onProductCountChange, shoppingCart } = useShoppingCart();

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
        {products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            value={shoppingCart[product.id]?.counter || 0}
            onChange={onProductCountChange}
            className="bg-dark text-white"
          >
            <ProductCard.Image className="custom-image" />
            <ProductCard.Title className="text-white" />
            <ProductCard.Buttons className="custom-buttons" />
          </ProductCard>
        ))}
      </div>

      <div className="shopping-cart">
        <h2>Cart</h2>

        {Object.values(shoppingCart).map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            value={product.counter}
            onChange={onProductCountChange}
            className="bg-dark text-white"
          >
            <ProductCard.Image className="custom-image" />
            <ProductCard.Title className="text-white" />
            <ProductCard.Buttons className="custom-buttons" />
          </ProductCard>
        ))}
      </div>
    </div>
  );
};
