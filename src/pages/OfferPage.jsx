import React from "react";
import { useParams, Link } from "react-router-dom";
import { offers, brands, categories } from "../data.js";

export default function OfferPage() {
  const { id } = useParams();
  const offer = offers.find((o) => String(o.id) === String(id));
  if (!offer) return <div className="p-10 text-center">Offer not found</div>;
  const brand = brands.find((b) => b.slug === offer.brand);
  const category = categories.find((c) => c.slug === offer.category);

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <Link to="/offers" className="text-sm text-gray-600 hover:underline">
        &larr; Back to offers
      </Link>
      <div className="grid md:grid-cols-3 gap-6 mt-4">
        <div className="md:col-span-2">
          <div className="rounded-xl overflow-hidden border mb-4">
            <img
              src={offer.image}
              alt={offer.title}
              className="w-full h-80 object-cover"
            />
          </div>
          <h1 className="text-2xl font-bold text-main text-brand-700">
            {offer.title}
          </h1>
          <p className="mt-2 text-gray-700">{offer.desc}</p>
        </div>
        <div className="space-y-4">
          <div className="border rounded-xl p-4 bg-white">
            <div className="flex items-center gap-3">
              <img src={brand.logo} alt={brand.name} className="h-10" />
              <div>
                <div className="font-semibold">{brand.name}</div>
                <div className="text-sm text-gray-500">{category?.name}</div>
              </div>
            </div>
            <button className="w-full mt-4 rounded-xl bg-indigo-600 text-white py-2">
              Get code
            </button>
            <a
              className="block text-center mt-2 text-sm text-main text-brand-600 hover:underline"
              href="#"
            >
              Visit brand
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
