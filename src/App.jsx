import { useState, useEffect } from "react";

import ShopHeader from "./components/header/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import Footer from "./components/footer/Footer";
import CartSummary from "./components/order/CartSummary.jsx";

import BakeTimer from "./practice/BakeTimer";
import NoteBox from "./practice/NoteBox";

function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [tries, setTries] = useState(0);

  const [search, setSearch] = useState("");

  const [cartIds, setCartIds] = useState(() => {
    return JSON.parse(localStorage.getItem("cartIds")) || [];
  });

  // Fetch products from server
  useEffect(() => {
    setLoading(true);
    setError("");

    const url = search
      ? `https://api.gutech.example/products?search=${encodeURIComponent(search)}`
      : "https://api.gutech.example/products";

    fetch(url)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Could not load products. Please try again.");
        }
        return res.json();
      })
      .then((data) => {
        setProducts(data);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [search, tries]);

  // Save cart whenever it changes
  useEffect(() => {
    localStorage.setItem("cartIds", JSON.stringify(cartIds));
  }, [cartIds]);

  // Update browser tab title
  useEffect(() => {
    document.title = cartIds.length > 0
      ? `Bake Box (${cartIds.length})`
      : "Bake Box";
  }, [cartIds]);

  const addToCart = (product) => {
    setCartIds((current) => [...current, product.id]);
  };

  // Convert cart IDs into product objects for CartSummary
  const cart = cartIds.reduce((items, id) => {
    const product = products.find((p) => p.id === id);

    if (!product) return items;

    const existing = items.find((item) => item.id === id);

    if (existing) {
      existing.quantity += 1;
     } else {
      items.push({ ...product, quantity: 1 });
    }

    return items;
  }, []);

  return (
    <div className="page">
      <ShopHeader search={search} setSearch={setSearch} />

      {loading ? (
        <h2>{search ? "Searching..." : "Loading the menu..."}</h2>
      ) : error ? (
        <div>
          <p>{error}</p>
          <button onClick={() => setTries((t) => t + 1)}>
            Try again
          </button>
        </div>
      ) : products.length === 0 ? (
        <p>No products match "{search}"</p>
      ) : (
        <ProductSection
          products={products}
          addToCart={addToCart}
        />
      )}

      <CartSummary cart={cart} />
      <ReviewSection />
      <OrderInfo />
      <Footer />

      <BakeTimer />
      <NoteBox />
    </div>
  );
}

export default App;