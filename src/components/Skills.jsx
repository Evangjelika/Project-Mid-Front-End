import React from 'react';

const Skills = () => {
  const skills = [
    { key: "html", label: "HTML — Semantic Markup" },
    { key: "css", label: "CSS — Responsive & Modern Layouts" },
    { key: "js", label: "JavaScript (ES6+) — Interactive UIs" },
    { key: "react", label: "React — Component-driven Interfaces" },
    { key: "tailwind", label: "Tailwind CSS — Utility-first Styling" },
    { key: "node", label: "Node.js — Backend & APIs" },
  ];

  return (
    <section id="skills" className="py-16 bg-pink-50">
      <div className="max-w-4xl mx-auto px-6">
        <h3 className="text-2xl font-bold text-pink-700">Skills</h3>
        <p className="mt-2 text-pink-600">Tools and technologies I use to build delightful web experiences.</p>

        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {skills.map((s) => (
            <div
              key={s.key}
              className="bg-white border border-pink-100 rounded-lg px-4 py-3 shadow-sm"
            >
              <div className="text-sm text-pink-700 font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;