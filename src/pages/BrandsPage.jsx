import React from "react";
import { brands } from "../data.js";
import BrandCard from "../components/BrandCard.jsx";

export default function BrandsPage() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-3xl font-bold text-main text-brand-700 mb-6">
        All Brands
      </h1>
      <div className="grid md:grid-cols-3 gap-4">
        {brands.map((b) => (
          <BrandCard key={b.slug} brand={b} />
        ))}
      </div>
    </div>
  );
}
