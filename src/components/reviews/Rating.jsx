function Rating({ stars }) {
  return <span className="stars">{"★".repeat(stars)}</span>;
}

export default Rating;