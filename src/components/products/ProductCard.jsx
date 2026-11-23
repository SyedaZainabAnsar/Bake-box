import Badge from "./Badge";

function ProductCard({ name, description, price, badgeText, badgeColor }) {
  return (
    <div className="card">
      <Badge text={badgeText} color={badgeColor} />
      <h3>{name}</h3>
      <p className="card-desc">{description}</p>
      <p className="price">Rs {price}</p>
    </div>
  );
}

export default ProductCard;