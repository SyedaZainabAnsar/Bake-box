
import Avatar from "./Avatar";
import Rating from "./Rating";

function ReviewCard({ name, rating, comment }) {
  return (
    <div className="review-card">
      <Avatar />
      <div className="review-body">
        <p className="review-name">
          {name} <Rating stars={rating} />
        </p>
        <p className="review-text">{comment}</p>
      </div>
    </div>
  );
}

export default ReviewCard;
