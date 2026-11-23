import Avatar from "./Avatar";
import Rating from "./Rating";

function SaraReview() {
  return (
    <div className="review-card">
      <Avatar />
      <div className="review-body">
        <p className="review-name">
          Sara A. <Rating />
        </p>
        <p className="review-text">
          Best brownies on campus. I ordered twice in one week!
        </p>
      </div>
    </div>
  );
}

export default SaraReview;