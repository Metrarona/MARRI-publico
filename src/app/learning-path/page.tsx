"use client";
import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import modules from '../../../public/data.json';

interface Module {
  id: string;
  title: string;
  description: string;
}

const ModuleLink = ({ module }: { module: Module }) => {
  const router = useRouter();
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('authToken');
    setIsAuthenticated(!!token);
  }, []);

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!isAuthenticated) {
      e.preventDefault();
      router.push('/login');
    }
  };

  return (
    <Link 
      href={`/learning-path/${module.id}`} 
      onClick={handleClick}
      className="text-indigo-400 hover:text-indigo-300 font-semibold text-sm"
    >
      Iniciar Módulo &rarr;
    </Link>
  );
};

export default function LearningPath() {
  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="text-center mb-24">
          <h1 className="text-4xl md:text-5xl font-extrabold mb-4">Trilha de Aprendizado</h1>
          <p className="text-lg md:text-xl text-gray-300 max-w-3xl mx-auto">
            Sua jornada para dominar a IA na educação, um passo de cada vez. Siga o caminho e desbloqueie seu potencial.
          </p>
        </div>

        <div className="relative">
          {/* The "road" - a line connecting the nodes */}
          <div className="absolute top-1/2 left-0 w-full h-1 bg-indigo-400/30 transform -translate-y-1/2 hidden md:block"></div>

          <div className="flex flex-col md:flex-row -mx-4">
            {modules.map((module, index) => (
              <div key={module.id} className="w-full md:w-1/4 px-4">
                <div className={`relative mb-12 md:mb-0 ${index % 2 === 0 ? 'md:mt-16' : 'md:-mt-16'}`}>
                  {/* Card */}
                  <div className="bg-gray-800 border-2 border-indigo-500 rounded-lg shadow-xl p-6 hover:shadow-indigo-400/40 hover:border-indigo-400 transition-all duration-300 transform hover:-translate-y-2">
                    <h2 className="text-xl font-bold mb-2">{module.title}</h2>
                    <p className="text-gray-400 mb-4 text-sm">{module.description}</p>
                    <ModuleLink module={module} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
