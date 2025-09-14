
import React from 'react';
import { HashRouter, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Footer from './components/Footer';
import Home from './pages/Home';
import PestDetection from './pages/PestDetection';
import CropAdvisory from './pages/CropAdvisory';
import MarketPrices from './pages/MarketPrices';
import Resources from './pages/Resources';
import Chatbot from './pages/Chatbot';

const App: React.FC = () => {
  return (
    <HashRouter>
      <div className="bg-gray-50 text-gray-800 min-h-screen flex flex-col font-sans">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/detect" element={<PestDetection />} />
            <Route path="/advisory" element={<CropAdvisory />} />
            <Route path="/prices" element={<MarketPrices />} />
            <Route path="/resources" element={<Resources />} />
            <Route path="/chat" element={<Chatbot />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </HashRouter>
  );
};

export default App;
