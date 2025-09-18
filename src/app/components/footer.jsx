import React from 'react';
import Image from 'next/image';
import LogoImage from '../../../public/imgs/logo-marri.png';

export default function Footer() {
  return (
    // Adicionamos o gradiente e ajustamos a cor do texto para branco
    <footer className="bg-[rgb(142,142,147)] py-12 mt-auto text-white">
      <div className="px-4 sm:px-6 lg:px-8">
        {/* Seção principal do footer */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
          {/* Logo e descrição */}
          <div className="max-w-md">
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center">
                {/* Aqui, o logo pode precisar de um fundo branco ou ser um SVG com a cor ajustada para contraste.
                Se for PNG, podemos usar uma div com background branco para dar destaque. */}
                <div className="bg-white rounded-full p-2">
                  <Image
                    src={LogoImage}
                    alt="MARRI Logo"
                    width={40}
                    height={40}
                    className="object-contain"
                  />
                </div>
              </div>
            </div>
            <p className="leading-relaxed text-gray-200">
              Plataforma de aprendizado de Inteligência Artificial para educadores.
            </p>
          </div>

          {/* Links do footer */}
          <div className="grid grid-cols-2 md:grid-cols-4 lg:col-span-2 gap-8">
            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Produto
              </h3>
              <ul className="space-y-3">
                <li><a href="/tracks" className="text-gray-200 hover:text-white transition-colors text-sm">Trilhas de Aprendizado</a></li>
                <li><a href="/simulator" className="text-gray-200 hover:text-white transition-colors text-sm">Simulador de Chat</a></li>
                <li><a href="/resources" className="text-gray-200 hover:text-white transition-colors text-sm">Recursos</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Empresa
              </h3>
              <ul className="space-y-3">
                <li><a href="/about" className="text-gray-200 hover:text-white transition-colors text-sm">Sobre Nós</a></li>
                <li><a href="/contact" className="text-gray-200 hover:text-white transition-colors text-sm">Contato</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Suporte
              </h3>
              <ul className="space-y-3">
                <li><a href="/docs" className="text-gray-200 hover:text-white transition-colors text-sm">Documentação</a></li>
                <li><a href="/guides" className="text-gray-200 hover:text-white transition-colors text-sm">Guias</a></li>
                <li><a href="/support" className="text-gray-200 hover:text-white transition-colors text-sm">Central de Ajuda</a></li>
                <li><a href="/status" className="text-gray-200 hover:text-white transition-colors text-sm">Status</a></li>
              </ul>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-semibold uppercase tracking-wider">
                Legal
              </h3>
              <ul className="space-y-3">
                <li><a href="/privacy" className="text-gray-200 hover:text-white transition-colors text-sm">Privacidade</a></li>
                <li><a href="/terms" className="text-gray-200 hover:text-white transition-colors text-sm">Termos de Uso</a></li>
                <li><a href="/cookies" className="text-gray-200 hover:text-white transition-colors text-sm">Cookies</a></li>
                <li><a href="/licenses" className="text-gray-200 hover:text-white transition-colors text-sm">Licenças</a></li>
              </ul>
            </div>
          </div>
        </div>

        {/* Barra inferior do footer */}
        {/* A cor da borda foi ajustada para um tom de branco para contraste */}
        <div className="border-t border-gray-300 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-sm text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600">
              &copy; {new Date().getFullYear()} MARRI. Todos os direitos reservados.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-600 hover:bg-gray-100 transition-all duration-200 hover:-translate-y-1" aria-label="GitHub">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd"></path>
                </svg>
              </a>
              <a href="#" className="w-10 h-10 flex items-center justify-center rounded-full bg-white text-blue-600 hover:bg-gray-100 transition-all duration-200 hover:-translate-y-1" aria-label="LinkedIn">
                <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                  <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"></path>
                </svg>
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}