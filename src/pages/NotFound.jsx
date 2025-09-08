import React from "react";
import { Link } from "react-router-dom";

export default function NotFound() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl">🤔</div>
      <h1 className="text-2xl font-bold mt-2">Page not found</h1>
      <p className="text-gray-600 mt-2">
        Try browsing categories or search for an offer.
      </p>
      <div className="mt-4">
        <Link to="/" className="text-main text-brand-600 hover:underline">
          Go home
        </Link>
      </div>
    </div>
  );
}
