import ShopHeader from "./components/header/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";

function App() {
  return (
    <div className="page">
      <ShopHeader />
      <ProductSection />
      <ReviewSection />

    </div>
  );
}

export default App;