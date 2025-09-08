import React from "react";
import Navbar from "./Navbar";
import Banner from "./Banner";
import HeroCarousel from "./HeroCarousal";
import FeaturedOffers from "./FeaturedOffers";
import Footer from "./Footer.jsx";

const HomePage = () => {
  return (
    <div>
      <Navbar />
      <Banner />
      <HeroCarousel />
      <FeaturedOffers />
      <Footer />
    </div>
  );
};

export default HomePage;
