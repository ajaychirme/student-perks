import React from "react";
import { Link } from "react-router-dom";

export default function OfferCard({ offer }) {
  return (
    <Link
      to={`/offer/${offer.id}`}
      className="border rounded-xl p-4 shadow-sm hover:shadow-md transition bg-white flex flex-col"
    >
      <div className="h-40 w-full overflow-hidden rounded-lg mb-3">
        <img
          src={offer.image}
          alt={offer.title}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="font-semibold text-lg text-main text-brand-700">
        {offer.title}
      </h3>
      <p className="text-sm text-gray-600 mt-2 flex-1">{offer.desc}</p>
      <div className="mt-3 text-xs text-gray-500">Brand: {offer.brand}</div>
    </Link>
  );
}
