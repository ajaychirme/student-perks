import React from "react";
import { offers } from "../data.js";
import OfferCard from "../components/OfferCard.jsx";

export default function OffersPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-main text-brand-700 mb-6">
        All Offers
      </h1>
      <div className="grid md:grid-cols-3 gap-4">
        {offers.map((o) => (
          <OfferCard key={o.id} offer={o} />
        ))}
      </div>
    </div>
  );
}
