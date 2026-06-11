export default function EmptyProducts() {
  return (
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
  );
}
