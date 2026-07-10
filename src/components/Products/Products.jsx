import { useEffect,useState } from 'react';
import axios from 'axios';
import ProductItem from './ProductItem';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';

const Products = () => {

    const [products, setProducts] = useState([]);

    useEffect(() => {
    axios
    .get('http://127.0.0.1:8000/api/v1/products')
    .then((response) => setProducts(response.data.results));
}, []);
    return (
        <section className="mx-auto py-16 bg-gray-50">
            <div className=" flex justify-between items-center px-4 md:px-8">
                <h2 className="text-3xl md:text-4xl font-bold">Trending Products</h2>
                <a href="#" className="text-blue-500 hover:underline">
                    View All
                </a>
            </div>
            {/* Product Slider */}
            <Swiper
                modules={[Navigation]}
                spaceBetween={10}
                slidesPerView={1}
                breakpoints={{
                    640: {
                        slidesPerView: 2,
                    },
                    768: {
                        slidesPerView: 3,
                    },
                    1024: {
                        slidesPerView: 4,
                    },
                }}
                navigation
                className="mySwiper mt-8 px-4 md:px-8"
            >
                {products.map((product) => (
                    <SwiperSlide key={product.id} className="flex justify-center">
                        <ProductItem key={product.id} product={product} />
                    </SwiperSlide>
                ))}

            </Swiper>
        </section>
    );
};

export default Products;