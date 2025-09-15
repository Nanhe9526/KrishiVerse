import React from 'react';
import KrishiLogo from './assets/KrishiLogo.png';
import ProfileLogo from './assets/ProfileLogo.svg'
import { Link } from 'react-router-dom';

const Header = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 bg-green-600 shadow-md">
      
      {/* Logo Section on the left */}
      <div className="flex items-center">
        <img src={KrishiLogo} alt="Krishi Logo" className="h-10 w-auto" />
        <span className="ml-2 text-xl font-bold text-gray-800">KrishiVerse</span>
      </div>

      {/* Right Side Section */}
      <div className="flex items-center gap-4">
        {/* Login Button */}
        <Link
          to="/loginpage"
          className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
        >
          Login
        </Link>

        {/* Profile Section */}
        <div className="flex items-center gap-2">
          <img
            src={ProfileLogo}
            alt="Profile"
            className="w-8 h-8 rounded-full"
          />
          
        </div>
      </div>
    </header>
  );
};

export default Header;
