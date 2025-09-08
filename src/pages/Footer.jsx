import React from "react";
import {
  FaInstagram,
  FaFacebook,
  FaTwitter,
  FaYoutube,
  FaTiktok,
  FaLinkedin,
  FaSpotify,
} from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-50 border-t mt-10">
      <div className="max-w-7xl mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-4 gap-10 text-sm">
        {/* Offer Categories */}
        <div>
          <h3 className="font-bold mb-3">OFFER CATEGORIES</h3>
          <ul className="space-y-2 text-blue-700">
            {[
              "Trending Offers",
              "Beauty",
              "Fashion",
              "Tech & Mobile",
              "Travel",
              "Health & Fitness",
              "Food & Drink",
              "Entertainment",
              "Education",
              "Gifting",
              "Home & Finance",
              "Automotive",
              "All offers",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:underline">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Start Talking */}
        <div>
          <h3 className="font-bold mb-3">START TALKING</h3>
          <ul className="space-y-2 text-blue-700">
            {[
              "  Talks",
              "The Tech Head",
              "The Explorer",
              "The Fashionista",
              "The Fitness Fanatic",
              "The Foodie",
              "The Entertainer",
              "The Nester",
              "The Academic",
              "The Eco-Champ",
              "  Tribes",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:underline">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Some Links */}
        <div>
          <h3 className="font-bold mb-3">SOME LINKS</h3>
          <ul className="space-y-2 text-blue-700">
            {[
              "Join  ",
              "  Membership Eligibility",
              "Student Discounts",
              "Apprentice Discounts",
              "Professionals Discounts",
              "What is  +",
              "Exclusive to  +",
              "Worldwide Discounts",
              "PASS Proof of Age ID",
              "  Cashback",
              "We are  ",
              "NUS extra is now  ",
              "Contact  ",
              "Become a Brand Partner",
              "Sell  ",
              "About  ",
              "Careers",
            ].map((item) => (
              <li key={item}>
                <a href="#" className="hover:underline">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Be Social */}
        <div>
          <h3 className="font-bold mb-3">BE SOCIAL</h3>
          <ul className="space-y-3">
            <li className="flex items-center space-x-2">
              <FaInstagram className="text-pink-500" />
              <a href="#">Instagram</a>
            </li>
            <li className="flex items-center space-x-2">
              <FaFacebook className="text-blue-600" />
              <a href="#">Facebook</a>
            </li>
            <li className="flex items-center space-x-2">
              <FaTwitter className="text-sky-500" />
              <a href="#">Twitter</a>
            </li>
            <li className="flex items-center space-x-2">
              <FaYoutube className="text-red-600" />
              <a href="#">Youtube</a>
            </li>
            <li className="flex items-center space-x-2">
              <FaTiktok className="text-black" />
              <a href="#">TikTok</a>
            </li>
            <li className="flex items-center space-x-2">
              <FaLinkedin className="text-blue-700" />
              <a href="#">LinkedIn</a>
            </li>
            <li className="flex items-center space-x-2">
              <FaSpotify className="text-green-500" />
              <a href="#">Spotify</a>
            </li>
          </ul>

          {/* Download App */}
          <div className="mt-6">
            <h3 className="font-bold mb-2">DOWNLOAD THE APP</h3>
            <div className="flex items-center space-x-4">
              <img
                src="https://upload.wikimedia.org/wikipedia/commons/7/78/Google_Play_Store_badge_EN.svg"
                alt="Google Play"
                className="h-10"
              />
              <div className="text-sm">
                <div className="flex items-center space-x-1">
                  <span className="text-yellow-500">★</span>
                  <span>3.9</span>
                </div>
                <p className="text-gray-500">2.19k reviews</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom */}
      <div className="bg-gray-100 text-center py-4 text-xs text-gray-600">
        © {new Date().getFullYear()} MyBrand. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
