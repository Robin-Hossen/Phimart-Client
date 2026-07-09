import book from "../../assets/images/book.png";
import banner_image_bg from "../../assets/images/banner_image_bg.jpg";
//dynamic carousel slide component
const CarouselSlide = ({title,subtitle,image}) => {
    return (
        <section className=" w-full h-[650px] bg-cover bg-center flex justify-center items-center px-4 md:px-8" style={{ backgroundImage : `url(${banner_image_bg})` }}>
            <div className=" max-w-6xl w-full flex flex-col md:flex-row items-center justify-between px-4 md:px-8 " >
                {/* left content */}
                <div className=" w-full md:w-1/2 text-center md:text-left mb-8 md:mb-0">
                    <h1 className="text-4xl md:text-5xl font-bold ">{title}</h1>
                    <p className="text-lg my-3 ">{subtitle}</p>
                    <button className="btn btn-primary px-6 py-3 rounded-full shadow-sm">Shop Now</button>
                </div>
                {/* right image */}
                <div className="w-1/2 md:w-1/2 flex justify-center">
                    <img  className="max-w-full md:max-w-md drop-shadow-2xl" src={image} alt="Book" />
                </div>
            </div>
        </section>
    );
};

export default CarouselSlide;