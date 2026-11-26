import ProductCard from "./ProductCard";
import { products } from "../../data/products.js";


function ProductSection() {
  return (
    <section>
      {/* keep your existing heading and wrapper element here */}
      {products.map((product) => (
        <ProductCard
          key={Math.random()}
          name={product.name}
          price={product.price}
        />
      ))}
    </section>
  );
}

export default ProductSection;