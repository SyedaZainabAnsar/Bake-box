
import ProductCard from "./ProductCard";

function ProductSection({ products, addToCart }) {
  return (
    <section>
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          inStock={product.inStock}
          left={product.left}
          addToCart={addToCart}
          product={product}
        />
      ))}
    </section>
  );
}

export default ProductSection;
