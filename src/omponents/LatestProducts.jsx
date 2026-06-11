import Link from "next/link";
import ProductCard from "@/omponents/ProductCard";
import EmptyProducts from "@/omponents/EmptyProducts";
import { fetchProducts } from "@/lib/api";

const LatestProducts = async () => {
  const AllProducts = await fetchProducts();

  return (
    <div className="bg-gray-100 py-10 px-4">
      <div className="max-w-[1400px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">

        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-gray-100">
          <h2 className="text-[#E95C2E] text-2xl font-bold">
            Latest Products
          </h2>

          <Link href="/products"><button className="bg-[#4351B9] text-white px-6 py-2 rounded-md font-semibold hover:bg-blue-800 transition shadow-sm">
            See more
          </button></Link>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-l border-t border-gray-100">
          {AllProducts.length === 0 ? (
            <EmptyProducts />
          ) : AllProducts.map((product) => (
            <ProductCard
              key={product._id}
              product={product}
              showSpecs={true}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

export default LatestProducts;
