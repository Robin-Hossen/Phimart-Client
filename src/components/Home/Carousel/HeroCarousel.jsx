
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';



// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import CarouselSlide from './CarouselSlide';
import book from "../../../assets/images/book.png";
import fashion from "../../../assets/images/fashion.png";
import technology from "../../../assets/images/technology.png";


const HeroCarousel = () => {
    
    const slides = [
        {
            title: "The Fine Print Book Collections",
            subtitle: "Discount Available. Grab your favorite books now.",
            image: book
        },
        {
            title: "Exclusive Fashion Collections",
            subtitle: "Discover the latest trends in fashion.",
            image: fashion
        },
        {
            title: "Explore the World of Technology",
            subtitle: "Stay updated with the latest technological advancements.",
            image: technology
        },
    ];

  return (
    <>
      <Swiper

        autoplay={{
          delay: 2500,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        navigation={true}
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <CarouselSlide title={slide.title} subtitle={slide.subtitle} image={slide.image} />
          </SwiperSlide>
        ))}
        
      </Swiper>
    </>
  );
}
export default HeroCarousel;
