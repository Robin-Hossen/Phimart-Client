import { FaStar } from "react-icons/fa6";




const StarRating = () => {
    return (
        <div>
            {[...Array(5)].map((_,i)=>{

                const value=i+1;
                return(
                    <FaStar key={value}
                    size={24}
                    className="cursor-pointer transition-colors duration-200 text-gray-300 hover:text-yellow-300"/>
                )
               
            })}
        </div>
    );
};

export default StarRating;