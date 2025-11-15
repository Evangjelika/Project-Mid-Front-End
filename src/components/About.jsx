import React, { useState } from 'react';

const About = () => {
  const [showEducation, setShowEducation] = useState(true);

  return (
    <section id="about" className="py-20 bg-gradient-to-b from-white via-pink-50 to-amber-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl font-bold text-center text-gray-800 mb-8">
          About Me
        </h2>
        <div className="flex flex-col md:flex-row items-center">
          <div className="md:w-1/3 mb-8 md:mb-0">
       
          </div>
          <div className="md:w-2/3 md:pl-12">
            <h3 className="text-2xl font-semibold text-gray-800 mb-4">
              Passionate Developer & Web Design
            </h3>
            <p className="text-gray-600 mb-4">
              Hello! I'm Pietersz Evangjelika, a System Information student with a deep interest in web development. Mahasiswa yang tertarik pada pengembangan aplikasi web dan teknologi digital.
            </p>
            <p className="text-gray-600">
              My journey in tech started with a curiosity for how things work, and it has grown into a passion for building digital solutions. I'm always eager to learn new technologies and improve my skills.
            </p>
            {/* Education section with toggle and soft white/pink/beige styling */}
            <div className="mt-6">
              <div className="flex items-center justify-between bg-white/60 backdrop-blur-sm border border-pink-100 rounded-lg p-4 shadow-sm">
                <div>
                  <h1 className="text-xl font-semibold text-pink-600">Pendidikan</h1>
                  <p className="text-sm text-gray-500">Riwayat pendidikan singkat</p>
                </div>
                <button
                  onClick={() => setShowEducation((s) => !s)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 bg-pink-600 text-white text-sm font-medium rounded-full shadow hover:bg-pink-500 transition"
                  aria-expanded={showEducation}
                >
                  {showEducation ? 'Sembunyikan' : 'Tampilkan'}
                </button>
              </div>

              <div className={`mt-4 overflow-hidden transition-all duration-300 ${showEducation ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'}`}>
                <div className="bg-pink-50/80 border border-pink-100 rounded-lg p-4">
                  <ul className="space-y-4 text-gray-700">
                    <li className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="font-medium text-gray-800">S1 Sistem Informasi</div>
                        <div className="text-sm text-gray-500">Universitas Klabat</div>
                      </div>
                      <div className="mt-2 md:mt-0 text-sm text-pink-600 font-medium">2021 - Sekarang</div>
                    </li>
                    <li className="flex flex-col md:flex-row md:items-center md:justify-between">
                      <div>
                        <div className="font-medium text-gray-800">SMA 1 MANADO</div>
                        <div className="text-sm text-gray-500">Sekolah Menengah Atas</div>
                      </div>
                      <div className="mt-2 md:mt-0 text-sm text-pink-600 font-medium">2020 - 2023</div>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;