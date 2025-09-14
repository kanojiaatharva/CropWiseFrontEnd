import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { NAVIGATION_LINKS } from '../constants';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center py-4">
          <Link to="/" className="flex items-center space-x-2">
             <svg className="w-8 h-8 text-green-600" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 9.75v.001a1.5 1.5 0 01-1.5 1.5h-5.25a1.5 1.5 0 01-1.5-1.5v-5.25a1.5 1.5 0 011.5-1.5h5.25a1.5 1.5 0 011.5 1.5v5.25z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M11.25 9.75v5.25a1.5 1.5 0 001.5 1.5h5.25a1.5 1.5 0 001.5-1.5v-5.25a1.5 1.5 0 00-1.5-1.5h-5.25a1.5 1.5 0 00-1.5 1.5z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 9.75v5.25a1.5 1.5 0 001.5 1.5h5.25a1.5 1.5 0 001.5-1.5v-5.25a1.5 1.5 0 00-1.5-1.5H3.75a1.5 1.5 0 00-1.5 1.5z" />
             </svg>
            <span className="text-xl font-bold text-green-700">
              CropWise
            </span>
          </Link>
          <nav className="hidden md:flex space-x-6">
            {NAVIGATION_LINKS.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `text-gray-600 hover:text-green-600 transition duration-300 ${isActive ? 'text-green-600 font-semibold border-b-2 border-green-600' : ''}`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </nav>
          <div className="md:hidden">
            <button onClick={() => setIsOpen(!isOpen)} className="text-gray-600 focus:outline-none">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d={isOpen ? "M6 18L18 6M6 6l12 12" : "M4 6h16M4 12h16m-7 6h7"}></path>
              </svg>
            </button>
          </div>
        </div>
        {isOpen && (
          <div className="md:hidden pb-4">
            <nav className="flex flex-col space-y-2">
              {NAVIGATION_LINKS.map((link) => (
                <NavLink
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-green-100 text-green-700' : 'text-gray-600 hover:bg-gray-100'}`
                  }
                >
                  {link.name}
                </NavLink>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;
