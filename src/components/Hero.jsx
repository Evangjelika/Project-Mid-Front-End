import React from 'react';

const Hero = () => {
  return (
    <section id="hero" className="py-20 bg-gradient-to-b from-pink-100 to-pink-50">
      <div className="container mx-auto px-6 text-center">
        <img
          src="/profile.jpg"
          alt="Profile"
          loading="lazy"
          className="w-32 h-32 max-w-[8rem] max-h-[8rem]
                     sm:w-36 sm:h-36 sm:max-w-[9rem] sm:max-h-[9rem]
                     md:w-40 md:h-40 md:max-w-[10rem] md:max-h-[10rem]
                     rounded-full mx-auto mb-6 shadow-md shadow-pink-200
                     object-cover border-2 border-white"
        />
        <h2 className="text-4xl font-bold text-gray-800 md:text-5xl">
          Hi, I'm <span className="text-pink-600">Pietersz Evangjelika</span>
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
