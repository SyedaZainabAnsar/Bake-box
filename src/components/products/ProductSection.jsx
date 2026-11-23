import ProductCard from "./ProductCard";

function ProductSection() {
  return (
    <section id="shop">
      <h2 className="section-title">Fresh from the oven</h2>
      <div className="card-row">
        <ProductCard
          name="Chocolate Brownies"
          description="Box of 12, fudgy and warm"
          price={450}
          badgeText="Bestseller"
          badgeColor="gold"
        />
        <ProductCard
          name="Nankhatai Box"
          description="Box of 12, cardamom flavour"
          price={350}
          badgeText="New"
          badgeColor="green"
        />
        <ProductCard
          name="Cinnamon Rolls"
          description="Box of 4, with cream cheese"
          price={500}
          badgeText="Bestseller"
          badgeColor="gold"
        />
      </div>
    </section>
  );
}

export default ProductSection;