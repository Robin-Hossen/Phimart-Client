
import banner_Img from "../../assets/images/banner-image-bg-1.jpg";
import bannerImg from "../../assets/images/banner-image3.png";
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
                   <div className="flex justify-center md:justify-start items-center gap-4 my-4 text-lg font-semibold">
                        <div>
                            <span className="text-2xl font-bold text-pink-400">25</span>
                            <br/>
                            days
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-pink-400">23</span>
                            <br/>
                            Hrs
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-pink-400">37</span>
                            <br/>
                            Mins
                        </div>
                        <div>
                            <span className="text-2xl font-bold text-pink-400">25</span>
                            <br/>
                            Secs
                        </div>
                        
                   </div>
                   
                    <button className="btn btn-secondary px-6 py-3 rounded-full shadow-sm">Shop Collection</button>
                </div>    

                
            </div>
        </section>
    );
};

export default DiscountSection;