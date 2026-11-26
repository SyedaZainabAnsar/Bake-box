import ProductCard from "./ProductCard";
import { products } from "../../data/products.js";


function ProductSection() {
  return (
    <section>
      {/* keep your existing heading and wrapper element here */}
      {products.map((product) => (
        <ProductCard
          key={product.id}
          name={product.name}
          price={product.price}
          inStock={product.inStock}
          left={product.left}
        />
      ))}
    </section>
  );
}

export default ProductSection;