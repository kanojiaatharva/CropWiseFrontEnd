
import React from 'react';

const Loader: React.FC<{ text?: string }> = ({ text = "Analyzing..." }) => {
  return (
    <div className="flex flex-col items-center justify-center space-y-4 p-8">
      <div className="w-16 h-16 border-4 border-dashed rounded-full animate-spin border-green-600"></div>
      <p className="text-lg font-semibold text-green-700">{text}</p>
    </div>
  );
};

export default Loader;
