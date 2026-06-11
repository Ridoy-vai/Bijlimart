import Link from "next/link";

export default function ProductCard({ product, showSpecs = false }) {
  return (
    <div className="bg-white p-4 flex flex-col border-r border-b border-gray-100 hover:shadow-lg transition group">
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

      {/* Specs */}
      {showSpecs && (
        <div className="space-y-1 mb-4 text-[11px] text-gray-600">
          {Object.entries(product.specifications || {})
            .slice(0, 4)
            .map(([key, value]) => (
              <div key={key} className="flex justify-between gap-2">
                <span className="text-gray-500 capitalize">{key}</span>
                <span className="text-gray-700 truncate max-w-[110px] text-right">
                  {value}
                </span>
              </div>
            ))}
        </div>
      )}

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

        <Link href={`/products/${product._id}`}>
          <button className="bg-blue-600 hover:bg-blue-700 text-white text-[12px] px-3 py-1 rounded">
            Buy
          </button>
        </Link>
      </div>
    </div>
  );
}
