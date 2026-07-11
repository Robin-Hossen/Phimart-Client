import HeroCarousel from "../components/Carousel/HeroCarousel";
import DiscountSection from "../components/Discount/DiscountSection";
import Features from "../components/Features";
import Products from "../components/Products/Products";



const home = () => {
    return (
        <div>
           <HeroCarousel />
           <Features />
           <Products />
           <DiscountSection />
        </div>
    );
};

export default home;