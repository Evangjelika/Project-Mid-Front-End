import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="py-20 bg-gradient-to-b from-pink-100 to-pink-50">
      <div className="container mx-auto px-6 text-center">
        <img
          src="/IMG_2888 2.JPG"
          alt="Profile"
          className="w-48 h-48 rounded-full mx-auto mb-6 shadow-pink border-4 border-white"
        />
        <h2 className="text-4xl font-bold text-gray-800 md:text-5xl">
          Hi, I'm <span className="text-pink-600">Evangeline</span>
        </h2>
        <p className="text-lg text-gray-600 mt-4">
          Web Developer / System Information Student
        </p>
        <a
          href="#contact"
          className="mt-8 inline-block bg-pink-500 text-white font-bold py-3 px-8 rounded-full hover:bg-pink-600 transition-transform transform hover:scale-105"
        >
          Get In Touch
        </a>
      </div>
    </section>
  );
};

export default Hero;
