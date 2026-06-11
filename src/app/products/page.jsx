import Link from "next/link";

const Products = async () => {
    let AllProducts = [];
    let fetchError = null;

    try {
        const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL_PROD}/products`, {
            cache: "no-store",
        });

        if (!res.ok) {
            throw new Error(`Failed to load products (HTTP ${res.status})`);
        }

        const data = await res.json();

        if (!Array.isArray(data)) {
            throw new Error("Unexpected response format from products API");
        }

        AllProducts = data;
    } catch (error) {
        console.error("Error fetching products:", error);
        fetchError = error.message || "Something went wrong while loading products";
        AllProducts = [];
    }

    return (
        <div className="bg-gray-100 py-10 px-4">
            <div className="max-w-[1400px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">

                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-100">
                    <h2 className="text-[#E95C2E] text-2xl font-bold">
                        All Products
                    </h2>
                </div>

                {/* Grid */}
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 border-l border-t border-gray-100">

                    {fetchError ? (
                        <div className="col-span-full flex items-center justify-center py-20">
                            <div className="text-center border border-dashed border-red-300 rounded-lg p-10 bg-red-50 w-full">
                                <h3 className="text-red-600 text-lg font-semibold">
                                    Failed to Load Products
                                </h3>
                                <p className="text-red-500 text-sm mt-2">
                                    {fetchError}
                                </p>
                            </div>
                        </div>
                    ) : AllProducts.length === 0 ? (
                        <div className="col-span-full flex items-center justify-center py-20">
                            <div className="text-center border border-dashed border-gray-300 rounded-lg p-10 bg-gray-50 w-full">
                                <h3 className="text-gray-500 text-lg font-semibold">
                                    No Products Available
                                </h3>
                                <p className="text-gray-400 text-sm mt-2">
                                    Please add some products first
                                </p>
                            </div>
                        </div>
                    ) : AllProducts.map((product) => (
                        <div
                            key={product._id}
                            className="bg-white p-4 flex flex-col border-r border-b border-gray-100 hover:shadow-lg transition group"
                        >

                            {/* Discount badge */}
                            <div className="absolute mt-[-16px] ml-[-16px] bg-[#F05A2D] text-white text-[11px] px-3 py-1 rounded-br-xl font-semibold">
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

                            {/* Specs (clean compact) */}
                            <div className="space-y-1 mb-4 text-[11px] text-gray-600">
                                {Object.entries(product.specifications || {})
                                    .slice(0, 4)
                                    .map(([key, value]) => (
                                        <div
                                            key={key}
                                            className="flex justify-between gap-2"
                                        >
                                            <span className="text-gray-500 capitalize">
                                                {key}
                                            </span>
                                            <span className="text-gray-700 truncate max-w-[110px] text-right">
                                                {value}
                                            </span>
                                        </div>
                                    ))}
                            </div>

                            {/* Price */}
                            <div className="mt-auto border-t pt-3 flex items-center justify-between">
                                <div>
                                    <p className="text-[#F05A2D] font-bold text-[16px]">
                                        {product.pricing?.salePrice ||
                                            product.pricing?.price}
                                        ৳
                                    </p>

                                    <p className="text-gray-400 text-[12px] line-through">
                                        {product.pricing?.price}৳
                                    </p>
                                </div>

                                <Link href={`/products/${product._id}`}>
                                    <button className="bg-blue-600 hover:bg-blue-700 text-white text-[12px] px-3 py-1 rounded">
                                        Buy
                                    </button>
                                </Link>
                            </div>

                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Products;