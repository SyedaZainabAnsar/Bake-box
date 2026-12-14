
import Badge from "./Badge";

function ProductCard({
  name,
  description,
  price,
  badgeText,
  badgeColor,
  inStock,
  left,
  product,
  addToCart
}) {
  return (
    <div className="card">
      <Badge text={badgeText} color={badgeColor} />

      {!inStock && (
        <span className="pill pill-soldout">Sold out</span>
      )}

      <h3>{name}</h3>
      <p className="card-desc">{description}</p>
      <p className="price">Rs {price}</p>

      {inStock && left < 5 && (
        <span className="pill pill-low">
          Only {left} left!
        </span>
      )}

      {inStock ? (
        <button onClick={() => addToCart(product)}>
          Add to box
        </button>
      ) : (
        <button disabled>Unavailable</button>
      )}
    </div>
  );
}

export default ProductCard;
