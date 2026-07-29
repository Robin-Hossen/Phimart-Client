import { useParams } from "react-router";
import ReviewForm from "./ReviewForm";
import authApiClient from "../../services/auth-api-client";
import { useEffect, useState } from "react";



const ReviewSection = () => {

    const { productId } = useParams();
    const [userCanReview,setUserCanReview]=useState(false);

    const onSubmit=async(data)=>{
        console.log(data);
        try {
            const res=await authApiClient.post(`/products/${productId}/reviews/`,data);
            console.log(res.data);
        } catch (error) {
            console.log("Error submitting review",error);
        }
        
    };

    const checkUserPermission=async()=>{
        try {
            const res = await authApiClient.get(`/orders/has_ordered/${productId}/`)
            
            setUserCanReview(res.data.hasOrdered);
        } catch (error) {
            console.log("Error chek user permission for give review",error);
        }
    }
    useEffect(()=>{
        checkUserPermission();
    },[])
    return (
        <div>
            {userCanReview && <ReviewForm onSubmit={onSubmit}/>}
        </div>
    );
};

export default ReviewSection;