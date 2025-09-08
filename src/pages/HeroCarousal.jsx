import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "./carousel.css"; // 👈 custom styles

const offers = Array.from({ length: 12 }).map((_, i) => ({
  id: i + 1,
  image: `/src/public/offer${i + 1}.jpeg`,
  title: `Special Offer ${i + 1}`,
  description: "Exclusive discount available for members.",
  cta: "GET OFFER",
}));

const HeroCarousel = () => {
  return (
    <div className="relative max-w-7xl mx-auto mt-6">
      <Swiper
        modules={[Navigation, Pagination, Autoplay]}
        navigation
        pagination={{ clickable: true }}
        loop={true}
        autoplay={{ delay: 3000, disableOnInteraction: false }}
        slidesPerView={3}
        spaceBetween={20}
        breakpoints={{
          320: { slidesPerView: 1 },
          768: { slidesPerView: 2 },
          1024: { slidesPerView: 3 },
        }}
      >
        {offers.map((offer) => (
          <SwiperSlide key={offer.id}>
            <div className="bg-white rounded-xl shadow p-4 h-full flex flex-col">
              <img
                src={offer.image}
                alt={offer.title}
                className="w-full h-[200px] object-cover rounded-md"
              />
              <h2 className="text-lg font-bold mt-3">{offer.title}</h2>
              <p className="text-gray-600 flex-grow">{offer.description}</p>
              <button className="bg-primary text-white px-4 py-2 rounded-full mt-3 hover:bg-primary-600 transition">
                {offer.cta}
              </button>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </div>
  );
};

export default HeroCarousel;
