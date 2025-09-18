"use client";
import { Inter } from 'next/font/google'
import './globals.css'
import Link from 'next/link'
import Image from 'next/image'
import Footer from './components/footer'
import React, { useState, useEffect } from 'react';

const inter = Inter({ subsets: ['latin'] })

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const handleStorageChange = () => {
      const token = localStorage.getItem('authToken');
      setIsAuthenticated(!!token);
    };

    // Check on initial load
    handleStorageChange();

    // Listen for storage changes (e.g., login/logout in other tabs)
    window.addEventListener('storage', handleStorageChange);

    // Listen for custom events that might signify an auth change
    window.addEventListener('authChange', handleStorageChange);


    return () => {
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('authChange', handleStorageChange);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    // Disparar evento para notificar outros componentes
    window.dispatchEvent(new Event('authChange'));
    // Opcional: redirecionar para a página de login
    // router.push('/login');
  };

  return (
    <html lang="pt-BR">
      <body className={`${inter.className} flex flex-col min-h-screen`}>
        <nav className="bg-[rgb(216,216,220)] py-2 sticky top-0 z-50 border-b border-transparent">
          <div className="container mx-auto flex justify-between items-center">
            <Link href="/">
              <Image src="/imgs/logo-marri.png" alt="MARRI" width={110} height={28} />
            </Link>
            <div className="flex items-center space-x-6">
              {isAuthenticated ? (
                <>
                  <Link href="/profile" className="text-gray-800 hover:text-black transition-colors duration-200 p-1">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                    </svg>
                  </Link>
                  <button onClick={handleLogout} className="text-gray-800 hover:text-black transition-colors duration-200 font-medium">
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <Link href="/login" className="text-gray-800 hover:text-black transition-colors duration-200 font-medium">
                    Login
                  </Link>
                  <Link href="/signup" className="text-gray-800 hover:text-black transition-colors duration-200 font-medium">
                    Cadastro
                  </Link>
                </>
              )}
            </div>
          </div>
        </nav>
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  )
}
