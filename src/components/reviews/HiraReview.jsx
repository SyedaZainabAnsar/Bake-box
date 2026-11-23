import Avatar from "./Avatar";
import Rating from "./Rating";

function HiraReview() {
  return (
    <div className="review-card">
      <Avatar />
      <div className="review-body">
        <p className="review-name">
          Hira M. <Rating />
        </p>
        <p className="review-text">
          The nankhatai tasted just like my grandmother's.
        </p>
      </div>
    </div>
  );
}

export default HiraReview;