'use client'; // এটি অবশ্যই দিতে হবে নাহলে স্লাইড হবে না

import React from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';

// Swiper এর প্রয়োজনীয় CSS ইমপোর্ট
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const products = [
  {
    id: 1,
    name: "Verbatim Noise Cancelling Headset with Boom Mic #66556",
    image: "https://www.startech.com.bd/image/cache/catalog/headphone/verbatim/66556/66556-01-228x228.webp",
    currentPrice: "2,000",
    oldPrice: "2,200",
    save: "550"
  },
  {
    id: 2,
    name: "Lenovo IdeaCentre 3 07IAB7 Core i7 12th Gen Desktop PC",
    image: "https://www.startech.com.bd/image/cache/catalog/desktop-pc/desktop-pc-package/lenovo-ideacentre-3-07iab7-01-228x228.jpg",
    currentPrice: "68,000",
    oldPrice: "74,800",
    save: "4,400"
  },
  {
    id: 3,
    name: "Smart SEK-S18ES 1.8 Liter Electric Kettle",
    image: "https://www.startech.com.bd/image/cache/catalog/home-appliance/kettle/smart/sek-s18es/sek-s18es-01-228x228.jpg",
    currentPrice: "600",
    oldPrice: "660",
    save: "1,540"
  },
  {
    id: 4,
    name: "Smart SEL-32B24K 32\" HD Basic LED TV",
    image: "https://www.startech.com.bd/image/cache/catalog/television/smart/sel-32b24k/sel-32b24k-01-228x228.jpg",
    currentPrice: "325,000",
    oldPrice: "357,500",
    save: "82,500"
  },
  {
    id: 5,
    name: "Havit HV-MP846 Gaming Mouse Pad",
    image: "https://www.startech.com.bd/image/cache/catalog/mouse-pad/havit/hv-mp846/hv-mp846-01-228x228.jpg",
    currentPrice: "150",
    oldPrice: "165",
    save: "55"
  },
  {
    id: 6,
    name: "Logitech G102 Lightsync Gaming Mouse",
    image: "https://www.startech.com.bd/image/cache/catalog/mouse/logitech/g102-lightsync/g102-lightsync-01-228x228.jpg",
    currentPrice: "1,900",
    oldPrice: "2,100",
    save: "200"
  }
];

const FeaturedProducts = () => {
  return (
    <section className="bg-[#f2f4f8] py-12 px-4">
      <div className="max-w-7xl mx-auto">
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <h2 className="text-[#3F51B5] text-2xl md:text-3xl font-bold mb-2">Featured Product</h2>
          <p className="text-gray-500 text-sm">Great product with great deal</p>
        </div>

        {/* Swiper Slider */}
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={15}
          slidesPerView={1}
          loop={true}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{
            clickable: true,
          }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="pb-12"
        >
          {products.map((product) => (
            <SwiperSlide key={product.id}>
              <div className="bg-white rounded-lg shadow-sm border border-gray-100 flex flex-col h-full relative group cursor-pointer overflow-hidden">
                
                {/* Save Badge */}
                <div className="absolute top-0 left-0 bg-[#F05A2D] text-white text-[11px] px-3 py-1 rounded-br-2xl z-10 font-bold">
                  Save: {product.save}৳
                </div>

                {/* Product Image Area */}
                <div className="p-6 h-56 flex items-center justify-center bg-white">
                  <img 
                    src={product.image} 
                    alt={product.name} 
                    className="max-h-full max-w-full object-contain group-hover:scale-105 transition-transform duration-300"
                  />
                </div>

                {/* Info Area */}
                <div className="p-4 flex flex-col flex-grow border-t border-gray-50">
                  <h3 className="text-[14px] font-bold text-gray-800 line-clamp-2 min-h-[40px] hover:text-blue-700 transition-colors">
                    {product.name}
                  </h3>
                  
                  <div className="mt-4 flex items-center gap-2">
                    <span className="text-[#F05A2D] font-extrabold text-base">
                      {product.currentPrice}৳
                    </span>
                    <span className="text-gray-400 text-sm line-through">
                      {product.oldPrice}৳
                    </span>
                  </div>
                </div>
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

       
      </div>
    </section>
  );
};

export default FeaturedProducts;