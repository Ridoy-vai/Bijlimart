"use client";

export default function ProductsError({ error, reset }) {
  return (
    <div className="bg-gray-100 py-10 px-4">
      <div className="max-w-[1400px] mx-auto bg-white rounded-lg shadow-sm overflow-hidden">
        <div className="flex flex-col items-center justify-center py-20 px-4">
          <h2 className="text-xl font-bold text-red-600 mb-3">
            Failed to Load Products
          </h2>
          <p className="text-gray-600 text-sm mb-6 text-center">
            {error?.message || "An error occurred while loading products."}
          </p>
          <button
            onClick={reset}
            className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    </div>
  );
}
