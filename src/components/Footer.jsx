import React from "react";

export default function Footer() {
  return (
    <div className="border-t mt-12 bg-gray-50">
      <div className="max-w-6xl mx-auto px-4 py-10 grid md:grid-cols-4 gap-8 text-sm text-gray-700">
        <div>
          <div className="font-semibold text-main text-main text-brand-700 mb-2">
            About
          </div>
          <p>
            Demo site inspired by —showcasing student discounts with React and
            Botpress chatbot.
          </p>
        </div>
        <div>
          <div className="font-semibold text-main text-brand-700 mb-2">
            Top Categories
          </div>
          <ul className="space-y-1">
            <li>
              <a href="#">Fashion</a>
            </li>
            <li>
              <a href="#">Food & Drink</a>
            </li>
            <li>
              <a href="#">Tech</a>
            </li>
            <li>
              <a href="#">Travel</a>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-main text-brand-700 mb-2">
            Brands
          </div>
          <ul className="space-y-1">
            <li>
              <a href="#">Nike</a>
            </li>
            <li>
              <a href="#">Apple</a>
            </li>
            <li>
              <a href="#">Domino's</a>
            </li>
          </ul>
        </div>
        <div>
          <div className="font-semibold text-main text-brand-700 mb-2">
            Legal
          </div>
          <p>All offers are dummy data for demo purposes only.</p>
        </div>
      </div>
    </div>
  );
}
