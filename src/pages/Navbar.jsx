import React, { useState } from "react";
import RufusButton from "./RufusButton";
import ChatbotWidget from "./ChatbotWidget.jsx";

const Navbar = () => {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <nav className="w-full border-b bg-white relative">
      <div className="max-w-7xl mx-auto flex items-center justify-between py-3 px-6">
        {/* Logo */}
        <div className="text-2xl font-bold text-primary">MyBrand</div>

        {/* Search */}
        <div className="flex-1 mx-6">
          <input
            type="text"
            placeholder="Search brands or offers"
            className="w-full border rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary"
          />
        </div>

        {/* Actions */}
        <div className="flex items-center space-x-4">
          <button className="font-semibold">LOGIN</button>
          <button className="bg-primary text-white px-4 py-2 rounded-full">
            JOIN NOW
          </button>
        </div>
      </div>

      {/* Menu */}
      <div className="max-w-7xl mx-auto flex justify-around items-center py-2 px-6 text-sm font-medium">
        <span>Cashback</span>
        <RufusButton
          label="Ask RUFUS"
          onClick={() => setChatOpen(true)} // 👈 open chatbot
        />
        <span>Discounts</span>
        <span>A-Z Brands</span>
        <span>Identification</span>
        <span>Worldwide</span>
        <span>Giveaways</span>
        <span> Talks</span>
      </div>

      {/* Chatbot */}
      <ChatbotWidget open={chatOpen} setOpen={setChatOpen} />
    </nav>
  );
};

export default Navbar;
