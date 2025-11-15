import React from 'react';

const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          About Me
        </h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 mb-8 md:mb-0">
            <img
              src="/IMG_2888 2.JPG"
              alt="About Evangjelika"
              className="rounded-lg shadow-lg w-48 h-48"
            />
          </div>
          <div className="md:w-2/3 md:pl-12">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Passionate Developer & Tech Enthusiast
            </h3>
            <p className="text-gray-600 mb-4">
              Hello! I'm Pietersz Evangjelika, a System Information student with a deep interest in web development. Mahasiswa yang tertarik pada pengembangan aplikasi web dan teknologi digital.
            </p>
            <p className="text-gray-600">
              My journey in tech started with a curiosity for how things work, and it has grown into a passion for building digital solutions. I'm always eager to learn new technologies and improve my skills.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;