import HeroCarousel from "../components/Carousel/HeroCarousel";
import Features from "../components/Features";
import Products from "../components/Products/Products";



const home = () => {
    return (
        <div>
           <HeroCarousel />
           <Features />
           <Products />
        </div>
    );
};

export default home;