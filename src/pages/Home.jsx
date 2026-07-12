import HeroCarousel from "../components/Home/Carousel/HeroCarousel";
import Categories from "../components/Home/Categories/Categories";

import DiscountSection from "../components/Home/Discount/DiscountSection";
import Features from "../components/Home/Features";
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