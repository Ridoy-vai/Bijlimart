'use client';

import React, { useEffect, useState } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Link from "next/link";

import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';

const FeaturedProducts = () => {
  const [AllProducts, setAllProducts] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_PROD}/products`, {
          cache: "no-store",
        });

        if (!res.ok) {
          throw new Error(`Failed to load featured products (HTTP ${res.status})`);
        }

        const data = await res.json();

        if (!Array.isArray(data)) {
          throw new Error("Unexpected response format from products API");
        }

        setAllProducts(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching featured products:", err);
        setError(err.message || "Something went wrong while loading featured products");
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
          {error ? (
            <SwiperSlide>
              <div className="text-center py-10 w-full">
                <p className="text-red-600 font-semibold">Failed to Load Featured Products</p>
                <p className="text-red-500 text-sm mt-1">{error}</p>
              </div>
            </SwiperSlide>
          ) : AllProducts.length === 0 ? (
            <SwiperSlide>
              <div className="text-center text-gray-500 py-10 w-full">
                No featured products found
              </div>
            </SwiperSlide>
          ) : (
            AllProducts.map((product) => (
              <SwiperSlide key={product._id}>
                <div className="bg-white p-4 flex flex-col border border-gray-100 hover:shadow-lg transition group relative mb-4">

                  {/* Discount badge */}
                  <div className="absolute top-2 left-2 bg-[#F05A2D] text-white text-[11px] px-3 py-1 rounded-br-xl font-semibold">
                    -{product.pricing?.discountPercent || 0}%
                  </div>

                  {/* Image */}
                  <div className="h-52 flex items-center justify-center mb-4 overflow-hidden rounded-md bg-gray-50">
                    <img
                      src={product.media?.thumbnail}
                      alt={product.title}
                      className="h-full w-full object-contain group-hover:scale-110 transition duration-300"
                    />
                  </div>

                  {/* Title */}
                  <h3 className="text-[14px] font-semibold text-gray-900 mb-3 line-clamp-2 group-hover:text-blue-600">
                    {product.title}
                  </h3>

                  {/* Price */}
                  <div className="mt-auto border-t pt-3 flex items-center justify-between">
                    <div>
                      <p className="text-[#F05A2D] font-bold text-[16px]">
                        {product.pricing?.salePrice || product.pricing?.price}৳
                      </p>

                      <p className="text-gray-400 text-[12px] line-through">
                        {product.pricing?.price}৳
                      </p>
                    </div>

                    {/* <Link href={`/products/${product._id}`}> */}
                      <button className="bg-blue-600 hover:bg-blue-700 text-white text-[12px] px-3 py-1 rounded">
                        Buy
                      </button>
                    {/* </Link> */}
                  </div>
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