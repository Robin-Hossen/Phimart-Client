import { useEffect,useState } from 'react';
import ProductItem from './ProductItem';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import ErrorAlert from '../ErrorAlert';
import apiClient from '../../services/api-client';

const Products = () => {

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {
        setLoading(true);
        apiClient
            .get('/products')
            .then((response) => setProducts(response.data.results))
            .catch((error) => setError(error.message))
            .finally(() => setLoading(false));
    }, []);
    return (
        <section className=" bg-gray-50">
           <div className="py-16  px-4 max-w-7xl mx-auto">
             <div className=" flex justify-between items-center px-4 md:px-8">
                <h2 className="text-3xl md:text-4xl font-bold">Trending Products</h2>
                <a href="#" className="text-blue-500 hover:underline">
                    View All
                </a>
            </div>
            {/* Spinner */}
            {loading && (
                <div className="flex justify-center items-center py-10">
                    <span className="loading loading-spinner text-secondary loading-xl text-center "></span>
                </div>
            )}

            {/* Error Message */}
            {error && <ErrorAlert  error={error} />}

            {/* Product Slider */}
            {!loading && !error && products.length > 0 && (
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
            )}
            {!loading && !error && products.length === 0 && (
                <div className="flex justify-center items-center py-10">
                    <p className="text-gray-500 text-lg">No products available.</p>
                </div>
            )}
           </div>
        </section>
    );
};

export default Products;
