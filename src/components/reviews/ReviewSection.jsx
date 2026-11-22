import SaraReview from "./SaraReview";
import HiraReview from "./HiraReview";

function ReviewSection() {
  return (
    <section id="reviews">
      <h2 className="section-title">What students say</h2>
      <div className="review-row">
        <SaraReview />
        <HiraReview />
      </div>
    </section>
  );
}

export default ReviewSection;