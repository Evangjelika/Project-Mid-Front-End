import React from 'react';

const Header = () => {
  return (
    <header className="bg-white/80 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto flex justify-between items-center p-4">
        <h1 className="text-2xl font-bold text-pink-600">MyPortfolio</h1>
        <nav>
          <ul className="flex space-x-4">
            <li><a href="#about" className="text-gray-700 hover:text-pink-600">About</a></li>
            <li><a href="#skills" className="text-gray-700 hover:text-pink-600">Skills</a></li>
            <li><a href="#projects" className="text-gray-700 hover:text-pink-600">Projects</a></li>
            <li><a href="#contact" className="text-gray-700 hover:text-pink-600">Contact</a></li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;
