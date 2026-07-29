import ReviewCard from "./ReviewCard";


const ReviewList = ({reviews,user}) => {
    return reviews.map((review)=>(
            <ReviewCard key={review.id} review={review} user={user}/>));
            
};

export default ReviewList;