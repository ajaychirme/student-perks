import React from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './pages/Navbar.jsx'
import Footer from './components/Footer.jsx'
import ChatbotWidget from './components/ChatbotWidget.jsx'
import HomePage from './pages/HomePage.jsx'
import CategoryPage from './pages/CategoryPage.jsx'
import BrandPage from './pages/BrandPage.jsx'
import OffersPage from './pages/OffersPage.jsx'
import OfferPage from './pages/OfferPage.jsx'
import BrandsPage from './pages/BrandsPage.jsx'
import SearchResults from './pages/SearchResults.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <BrowserRouter>
      <div className="min-h-screen flex flex-col font-sans text-gray-800">
        
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/category/:slug" element={<CategoryPage />} />
            <Route path="/brand/:slug" element={<BrandPage />} />
            <Route path="/offers" element={<OffersPage />} />
            <Route path="/offer/:id" element={<OfferPage />} />
            <Route path="/brands" element={<BrandsPage />} />
            <Route path="/search" element={<SearchResults />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <ChatbotWidget />
      </div>
    </BrowserRouter>
  )
}
