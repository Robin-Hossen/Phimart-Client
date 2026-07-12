import HeroCarousel from "../components/Carousel/HeroCarousel";
import Categories from "../components/Categories/Categories";

import DiscountSection from "../components/Discount/DiscountSection";
import Features from "../components/Features";
import Products from "../components/Products/Products";



const Home = () => {
    return (
        <div>
           <HeroCarousel />
           <Features />
           <Categories />
           <Products />
           <DiscountSection />
           
        </div>
    );
};

export default Home;