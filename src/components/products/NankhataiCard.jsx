function NankhataiCard() {
  const price = 350;

  return (
    <div className="card">
      <span className="badge badge-green">New</span>
      <h3>Nankhatai Box</h3>
      <p className="card-desc">Box of 12, cardamom flavour</p>
      <p className="price">Rs {price}</p>
    </div>
  );
}

export default NankhataiCard;