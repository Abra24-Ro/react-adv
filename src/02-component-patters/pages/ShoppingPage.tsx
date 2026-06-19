import { ProductCard } from "../components";
import "../styles/custom-styles.css";

import { products } from "../data/products.data";

const product = products[0];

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
        <ProductCard
          product={product}
          className="bg-dark text-white"
          initialValues={{
            count: 4,
            maxCount: 10,
          }}
        >
          {({ reset, isMaxCountReached, increasyBy, counter }) => (
            <>
              <ProductCard.Image className="custom-image" />
              <ProductCard.Title className="text-white" />
              <ProductCard.Buttons className="custom-buttons" />

              <button
                disabled={counter === 4}
                className="reset-button"
                onClick={reset}
              >
                Reset
              </button>

              <button
                disabled={counter === 0}
                className="reset-button"
                onClick={() => increasyBy(-2)}
              >
                -2
              </button>

              <button
                disabled={isMaxCountReached}
                onClick={() => increasyBy(2)}
                className="reset-button"
              >
                +2
              </button>
            </>
          )}
        </ProductCard>
      </div>
    </div>
  );
};