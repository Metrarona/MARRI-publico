import React from 'react';

export default function Action() {
  return (
    <section className="relative py-28 px-4 sm:px-6 lg:px-8 bg-[rgb(216,216,220)] overflow-hidden">
      {/* Floating geometric shapes */}
      <div className="absolute top-20 left-10 w-40 h-40 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 opacity-20 blur-3xl"></div>
      <div className="absolute bottom-20 right-10 w-60 h-60 bg-gradient-to-r from-blue-500 to-purple-600 opacity-10 blur-3xl"></div>
      <div className="absolute top-1/2 right-1/4 w-32 h-32 rotate-45 bg-white opacity-5"></div>

      <div className="relative max-w-6xl mx-auto text-center">
        {/* Main heading with consistent gradient */}
        <h1 className="text-5xl md:text-8xl font-extrabold mb-8">
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
            VAMOS COMEÇAR JUNTOS?
          </span>
          <span className="block text-xl text-gray-900 mt-4">SUA JORNADA IA COMEÇA AQUI</span>
        </h1>
        
        {/* Divider with consistent gradient */}
        <div className="relative my-12 h-1.5 bg-gradient-to-r from-transparent via-blue-500 to-purple-600 mx-auto w-1/2"></div>
        
        {/* Glowing CTA button with consistent gradient */}
        <div className="mt-12">
          <a 
            href="/learning-path" 
            target="_blank"
            rel="noopener noreferrer"
            className="px-10 py-4 bg-gradient-to-r from-blue-500 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg hover:shadow-blue-500/30 transition-all duration-300 hover:scale-105 inline-block"
          >
            Vamos lá!
          </a>
        </div>
      </div>
    </section>
  );
}