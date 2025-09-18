'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';

interface User {
  name: string;
  email: string;
  level: string;
  profileImage: string;
  stats: {
    label: string;
    value: number;
    color: string;
  }[];
}

export default function Profile() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem('authToken');
      if (!token) {
        setError('Você não está logado.');
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('/api/profile', {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });

        if (response.ok) {
          const data = await response.json();
          setUser({
            ...data.user,
            profileImage: '/imgs/profile-placeholder.png', // Placeholder
          });
        } else {
          setError('Falha ao carregar o perfil.');
        }
      } catch (error) {
        setError('Ocorreu um erro.');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  if (loading) {
    return <div className="text-center py-24">Carregando perfil...</div>;
  }

  if (error) {
    return <div className="text-center py-24 text-red-500">{error}</div>;
  }

  if (!user) {
    return <div className="text-center py-24">Não foi possível carregar o perfil.</div>;
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-[rgb(216,216,220)] p-4">
      <div className="w-full max-w-2xl p-8 space-y-8 bg-white rounded-lg shadow-lg">
        {/* Seção superior do perfil com foto e informações básicas */}
        <div className="flex flex-col md:flex-row items-center md:items-start gap-6 border-b pb-6 border-gray-200">
          <div className="flex-shrink-0">
            {/* Adicionamos a foto de perfil */}
            <div className="relative w-28 h-28 rounded-full overflow-hidden border-4 border-white shadow-md">
              <Image
                src={user.profileImage}
                alt="Foto de Perfil"
                layout="fill"
                objectFit="cover"
              />
            </div>
          </div>
          <div className="text-center md:text-left flex-grow">
            <h1 className="text-4xl font-bold text-gray-900 mb-1">{user.name}</h1>
            <p className="text-lg text-gray-600 font-medium">{user.level}</p>
            <p className="text-sm text-gray-500">{user.email}</p>
          </div>
        </div>

        {/* Seção de Estatísticas e Desempenho */}
        <div className="space-y-6">
          <h2 className="text-2xl font-semibold text-gray-900 text-center md:text-left">Estatísticas de Desempenho</h2>
          
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 text-center">
            {user.stats.map((stat, index) => (
              <div key={index} className="bg-gray-100 p-4 rounded-lg shadow-sm">
                <p className="text-sm font-medium text-gray-600 uppercase">{stat.label}</p>
                <p className={`text-3xl font-bold ${stat.color}`}>{stat.value}</p>
              </div>
            ))}
          </div>
        </div>
        
        {/* Botão de edição e link de retorno */}
        <div className="space-y-4 pt-6">
          <button className="p-3 w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-md hover:opacity-90 transition-opacity duration-300 font-semibold">
            Editar Perfil
          </button>
          <div className="text-center">
            <Link href="/learning-path">
              <span className="text-blue-500 hover:text-blue-400 transition-colors cursor-pointer">
                Voltar para a Trilha de Aprendizado
              </span>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}