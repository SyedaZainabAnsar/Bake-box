import { reviews } from "../../data/reviews";
import ReviewCard from "./ReviewCard";

function ReviewSection() {
  let total = 0;

  for (let i = 0; i < reviews.length; i++) {
    total = total + reviews[i].rating;
  }

  let average = total / reviews.length;

  return (
    <div>
      <h2>Customer Reviews</h2>

      {reviews.length === 0 ? (
        <p>No reviews yet. Be the first!</p>
      ) : (
        <>
          <p>Average rating: {average.toFixed(1)}</p>

          {reviews.map((review) => (
            <ReviewCard
              key={review.id}
              name={review.name}
              rating={review.rating}
              comment={review.comment}
            />
          ))}
        </>
      )}
    </div>
  );
}

export default ReviewSection;