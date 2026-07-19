import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';
import 'swiper/css/scrollbar';
import { useState } from 'react';
import { Navigation, Thumbs } from 'swiper/modules';
import defaultImage from "../../assets/default_product.jpg";

const ProductImageGallary = ({images,ProductName}) => {
    const [thumsSwiper]=useState(null);

    const displayImages=images.length>0?images:[{image:defaultImage}];
    return (
        <div className='rounded-lg boeder overflow-hidden'>
            <Swiper
            modules={[Thumbs,Navigation]}
            navigation
            thumbs={{swiper:thumsSwiper && !thumsSwiper.destroyed? thumsSwiper:null}}
            className='product-main-slide'
            >
                {displayImages.map((imageObj,index)=>(
                    <SwiperSlide key={index}>
                        <div className='aspect-square bg-base-100'>
                            <img src={imageObj.image} alt={ProductName} className='h-full object-contain'/>

                        </div>
                    </SwiperSlide>
                ))}
            </Swiper>
        </div>
    );
};

export default ProductImageGallary;