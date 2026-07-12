
import banner_Img from "../../../assets/images/banner-image-bg-1.jpg";
import bannerImg from "../../../assets/images/banner-image3.png";
import DiscountTimer from "./DiscountTimer";
//dynamic discount section component
const DiscountSection = () => {
    return (
        <section className=" w-full h-[600px] bg-cover bg-center flex justify-center items-center px-4 md:px-8" style={{ backgroundImage : `url(${banner_Img})` }}>
            <div className=" container w-full flex flex-col md:flex-row items-center justify-between " >
                {/* left content */}
                <div className="max-w-md md:w-1/2 flex justify-center">
                    <img  className="w-2/3 md:w-full drop-shadow-2xl " src={bannerImg} alt="" />
                </div>
                {/* right image */}
                <div className=" w-full md:w-1/2 text-center md:text-left mb-8 md:mb-0">
                    <h1 className="text-4xl md:text-5xl font-bold ">30% Discount On All Products.Hurry Up!!!</h1>
                    {/* coundown timer */}
                    <DiscountTimer />
                
                    <button className="btn btn-secondary px-6 py-3 rounded-full shadow-sm">Shop Collection</button>
                </div>    

                
            </div>
        </section>
    );
};

export default DiscountSection;