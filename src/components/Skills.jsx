import React from 'react';

const Skills = () => {
  const skills = [
    'HTML',
    'CSS',
    'JavaScript',
    'React',
    'Tailwind',
    'Node.js',
  ];

  return (
    <section id="skills" className="py-20 bg-rose-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-12">
          My Skills
        </h2>
        <div className="flex flex-wrap justify-center gap-4">
          {skills.map((skill) => (
            <div
              key={skill}
              className="bg-white py-3 px-6 rounded-full shadow-md text-gray-700 font-medium transition-transform transform hover:scale-110 hover:text-pink-600"
            >
              {skill}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;