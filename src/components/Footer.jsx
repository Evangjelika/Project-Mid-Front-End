import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-pink-900 text-white py-6">
      <div className="container mx-auto px-6 text-center">
        <p>&copy; {new Date().getFullYear()} Pietersz Evangjelika. All rights reserved.</p>
        <p className="text-sm text-pink-200 mt-1">
          Made with <span className="text-pink-400">&hearts;</span> using React & Tailwind CSS
        </p>
      </div>
    </footer>
  );
};

export default Footer;