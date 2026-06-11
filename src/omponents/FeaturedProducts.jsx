'use client';

import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Link from "next/link";
import ProductCard from "@/omponents/ProductCard";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const FeaturedProducts = () => {
  const [AllProducts, setAllProducts] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_PROD}/products`, {
          cache: "no-store",
        });
        const data = await res.json();
        setAllProducts(data || []);
      } catch (error) {
        console.log(error);
        setAllProducts([]);
      }
    };

    fetchProducts();
  }, []);

  return (
    <section className="bg-[#f2f4f8] py-12 px-4">
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-[#3F51B5] text-2xl md:text-3xl font-bold mb-2">
            Featured Product
          </h2>
          <p className="text-gray-500 text-sm">
            Great product with great deal
          </p>
        </div>

        {/* Swiper */}
        <Swiper
          modules={[Autoplay, Pagination, Navigation]}
          spaceBetween={15}
          slidesPerView={1}
          loop={AllProducts.length > 1}
          autoplay={{
            delay: 2500,
            disableOnInteraction: false,
          }}
          pagination={{ clickable: true }}
          breakpoints={{
            640: { slidesPerView: 2 },
            768: { slidesPerView: 3 },
            1024: { slidesPerView: 4 },
            1280: { slidesPerView: 5 },
          }}
          className="pb-12"
        >
          {AllProducts.length === 0 ? (
            <SwiperSlide>
              <div className="text-center text-gray-500 py-10 w-full">
                No featured products found
              </div>
            </SwiperSlide>
          ) : (
            AllProducts.map((product) => (
              <SwiperSlide key={product._id}>
                <div className="mb-4">
                  <ProductCard product={product} showSpecs={false} />
                </div>
              </SwiperSlide>
            ))
          )}
        </Swiper>

      </div>
    </section>
  );
};

export default FeaturedProducts;
