import ShopHeader from "./components/header/ShopHeader";
import ProductSection from "./components/products/ProductSection";
import ReviewSection from "./components/reviews/ReviewSection";
import OrderInfo from "./components/order/OrderInfo";
import Footer from "./components/footer/Footer";
import CartSummary from "./components/order/CartSummary.jsx";

function App() {
  return (
    <div className="page">
      <ShopHeader />
      <ProductSection />
      <ReviewSection />
      <OrderInfo />
      <Footer />
      <CartSummary />

    </div>
  );
}

export default App;