import React from "react";
import { Link } from "react-router-dom";

function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#0C304D] px-4">
      <div className="text-center text-white">
        <h1 className="text-7xl md:text-9xl font-bold text-cyan-400">
          404
        </h1>

        <h2 className="text-2xl md:text-4xl font-semibold mt-4">
          Page Not Found
        </h2>

        <p className="mt-4 text-gray-300 max-w-md mx-auto">
          Sorry, the page you are looking for doesn't exist or has been moved.
        </p>

        <Link
          to="/"
          className="inline-block mt-8 bg-cyan-500 hover:bg-cyan-600 px-6 py-3 rounded-lg font-semibold transition"
        >
          Back To Home
        </Link>
      </div>
    </div>
  );
}

export default NotFound;