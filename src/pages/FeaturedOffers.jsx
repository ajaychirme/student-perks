import React from "react";

const featured = [
  { id: 1, title: "Nike Student Discount", img: "/src/public/fOffer1.jpeg" },
  { id: 2, title: "Spotify Premium Free Trial", img: "/src/public/fOffer2.jpeg" },
  { id: 3, title: "Amazon Prime Student", img: "/src/public/fOffer3.jpeg" },
  { id: 4, title: "Samsung Galaxy Deal", img: "/src/public/fOffer4.jpeg" },
];

const FeaturedOffers = () => {
  return (
    <div className="max-w-7xl mx-auto mt-8 px-6">
      <h2 className="text-xl font-bold mb-4">FEATURED OFFERS</h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {featured.map((offer) => (
          <div
            key={offer.id}
            className="bg-white rounded-lg shadow hover:shadow-lg transition"
          >
            <img
              src={offer.img}
              alt={offer.title}
              className="w-full h-40 object-cover rounded-t-lg"
            />
            <div className="p-4">
              <h3 className="font-semibold">{offer.title}</h3>
              <button className="mt-3 text-primary font-bold">View Offer</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FeaturedOffers;
