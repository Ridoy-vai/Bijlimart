import Link from "next/link";

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] px-4">
      <div className="text-center max-w-md">
        <h2 className="text-6xl font-extrabold text-gray-300 mb-4">404</h2>
        <h3 className="text-xl font-bold text-gray-800 mb-2">
          Page Not Found
        </h3>
        <p className="text-gray-500 text-sm mb-6">
          The page you are looking for does not exist or has been moved.
        </p>
        <Link
          href="/"
          className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-medium px-6 py-2.5 rounded-lg transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}
