import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-white border-t mt-auto">
      <div className="container mx-auto px-4 py-6 text-center text-gray-500">
        <p>&copy; {new Date().getFullYear()} CropWise. All rights reserved.</p>
        <p className="text-sm mt-1">Empowering Farmers with AI Technology & Together we can transform agriculture for small and marginal farmers.</p>
        <p className="text-sm mt-2">
          Made with <span className="text-red-500">❤️</span> by <span className="font-medium text-green-600">Green Coders</span>
        </p>
      </div>
    </footer>
  );
};

export default Footer;