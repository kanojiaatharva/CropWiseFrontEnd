
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} Smart Crop Advisory System. All rights reserved.</p>
        <p className="text-sm mt-1">Empowering Farmers with AI Technology</p>
      </div>
    </footer>
  );
};

export default Footer;
