"use client";

import { useParams } from "next/navigation"; // useParams ব্যবহার করতে হবে
import { useEffect, useState } from "react";

const ProductDetails = () => {
  const params = useParams();
  const id = params.id;

  const [product, setProduct] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!id) return;

    const fetchProduct = async () => {
      try {
        const res = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL_PROD}/products/${id}`
        );

        if (res.status === 404) {
          setProduct(null);
          setError(null);
          return;
        }

        if (!res.ok) {
          throw new Error(`Server error (HTTP ${res.status})`);
        }

        const data = await res.json();

        if (!data || typeof data !== "object" || !data.title) {
          setProduct(null);
          setError(null);
          return;
        }

        setProduct(data);
        setError(null);
      } catch (err) {
        console.error("Error fetching product:", err);
        setError(err.message || "Something went wrong while loading the product");
        setProduct(null);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]);

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-600"></div>
        <span className="ml-3 text-xl font-semibold">Loading...</span>
      </div>
    );
  }

  if (error) {
    return (
      <div className="text-center py-20">
        <h2 className="text-red-600 text-xl font-bold">Failed to Load Product</h2>
        <p className="text-red-500 text-sm mt-2">{error}</p>
      </div>
    );
  }

  if (!product) {
    return <div className="text-center py-20 text-red-500 text-xl font-bold">Product not found!</div>;
  }

  const {
    title,
    brand,
    category,
    pricing,
    inventory,
    specifications,
    variants,
    media,
    rating,
    warranty,
    madeIn,
  } = product;

  return (
    <div className="max-w-7xl mx-auto px-4 py-10 bg-gray-50 min-h-screen">
      <div className="grid lg:grid-cols-2 gap-12 bg-white p-8 rounded-2xl shadow-sm">

        {/* Product Image Section */}
        <div>
          <div className="border rounded-xl overflow-hidden bg-white p-4">
            <img
              src={media?.thumbnail}
              alt={title}
              className="w-full h-[450px] object-contain hover:scale-105 transition-transform duration-300"
            />
          </div>

          <div className="grid grid-cols-4 gap-4 mt-6">
            {media?.images?.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`product-${index}`}
                className="border rounded-lg h-24 w-full object-cover cursor-pointer hover:border-blue-500 transition-all"
              />
            ))}
          </div>
        </div>

        {/* Product Info Section */}
        <div className="flex flex-col">
          <div className="mb-4">
            <span className="bg-blue-100 text-blue-600 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider">
              {category}
            </span>
          </div>

          <h1 className="text-4xl font-extrabold text-gray-900 leading-tight">{title}</h1>

          <div className="flex items-center gap-6 mt-4 pb-6 border-b border-gray-100">
            <p className="text-gray-500">
              Brand: <span className="font-bold text-gray-800">{brand}</span>
            </p>
            <div className="flex items-center gap-1 bg-yellow-50 px-2 py-1 rounded">
              <span className="text-yellow-500 text-lg">★</span>
              <span className="font-bold text-gray-700">{rating}</span>
            </div>
            <p className="text-sm text-gray-400">SKU: {inventory?.sku}</p>
          </div>

          <div className="mt-8">
            <div className="flex items-center gap-4">
              <span className="text-5xl font-black text-blue-600">
                ৳{pricing?.salePrice?.toLocaleString()}
              </span>
              <div className="flex flex-col">
                <span className="text-lg text-gray-400 line-through">৳{pricing?.price?.toLocaleString()}</span>
                <span className="text-red-500 font-bold text-sm bg-red-50 px-2 py-0.5 rounded">
                  {pricing?.discountPercent}% OFF
                </span>
              </div>
            </div>
            <p className={`mt-3 font-medium ${inventory?.stock > 0 ? 'text-green-600' : 'text-red-500'}`}>
              ● {inventory?.stock > 0 ? `In Stock (${inventory.stock} units)` : 'Out of Stock'}
            </p>
          </div>

          {/* Variants Section */}
          <div className="mt-10">
            <h3 className="font-bold text-gray-800 text-lg mb-4">Select Variant</h3>
            <div className="flex gap-4 flex-wrap">
              {variants?.map((variant, index) => (
                <div
                  key={index}
                  className="border-2 border-gray-100 hover:border-blue-500 rounded-xl p-3 cursor-pointer transition-all bg-gray-50"
                >
                  <div className="flex items-center gap-2 mb-2">
                    <div
                      className="w-4 h-4 rounded-full shadow-inner"
                      style={{ backgroundColor: variant.colorHex }}
                    />
                    <span className="text-sm font-bold text-gray-700">{variant.color}</span>
                  </div>
                  <p className="text-xs text-gray-500">{variant.storage} | Stock: {variant.stock}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="mt-auto pt-10 flex gap-4">
            <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-blue-200 transition-all active:scale-95">
              Add To Cart
            </button>
            <button className="flex-1 bg-gray-900 hover:bg-black text-white font-bold py-4 rounded-xl shadow-lg shadow-gray-300 transition-all active:scale-95">
              Buy Now
            </button>
          </div>
        </div>
      </div>

      {/* Specifications Grid */}
      <div className="mt-12 grid md:grid-cols-3 gap-8">
        <div className="md:col-span-2 bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-gray-800 flex items-center gap-2">
            <span className="w-2 h-8 bg-blue-600 rounded-full"></span>
            Specifications
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-y-6 gap-x-12">
            {Object.entries(specifications).map(([key, value]) => (
              <div key={key} className="border-b border-gray-50 pb-2">
                <p className="text-gray-400 text-sm capitalize">{key.replace(/([A-Z])/g, ' $1')}</p>
                <p className="font-semibold text-gray-700">{value}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-2xl p-8 shadow-sm">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Support & Info</h2>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <span className="text-gray-500 font-medium">Warranty</span>
              <span className="text-gray-900 font-bold">{warranty?.duration} {warranty?.unit} ({warranty?.type})</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 font-medium">Origin</span>
              <span className="text-gray-900 font-bold">{madeIn}</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-gray-500 font-medium">Warehouse</span>
              <span className="text-gray-900 font-bold">{inventory?.warehouse}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;