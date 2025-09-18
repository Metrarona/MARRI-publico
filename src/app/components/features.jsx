import React from 'react';

export default function Features() {
  return (
    <div className="bg-[rgb(216,216,220)] py-20">
      <div className="mx-auto">
        {/* Título */}
        <div className="text-center mb-16">
          <span className="inline-block bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-semibold px-4 py-1 rounded-3xl uppercase tracking-wide">
            Recursos
          </span>
          <h2 className="mt-6 text-3xl md:text-4xl font-bold text-gray-900 leading-tight">
            Domine a Inteligência Artificial na Educação
          </h2>
          <p className="mt-4 text-lg text-gray-700 mx-auto">
            Nossa plataforma é o seu guia para integrar ferramentas de IA na sua rotina. Aprenda a usá-las para inovar, otimizar tarefas e criar um ambiente de aprendizado mais dinâmico.
          </p>
        </div>

        {/* Grid de Recursos */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 lg:gap-16 px-6 lg:px-8">
          
          {/* Feature 1 */}
          <div className="flex flex-col items-start p-8 border border-gray-200 rounded-[2rem] hover:shadow-xl transition-shadow duration-300 bg-white">
            <div className="w-16 h-16 flex-shrink-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.746 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Aprendizado para Planejamento de Aulas</h3>
            <p className="mt-2 text-gray-600">
              Descubra como utilizar ferramentas de IA para pesquisar, organizar e estruturar planos de ensino inovadores, economizando seu tempo e potencializando o aprendizado dos alunos.
            </p>
          </div>

          {/* Feature 2 */}
          <div className="flex flex-col items-start p-8 border border-gray-200 rounded-[2rem] hover:shadow-xl transition-shadow duration-300 bg-white">
            <div className="w-16 h-16 flex-shrink-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Estratégias de Avaliação com IA</h3>
            <p className="mt-2 text-gray-600">
              Aprenda a interpretar dados gerados por IA para obter análises detalhadas do progresso de cada estudante. Use insights para identificar pontos fortes e fracos e personalizar sua abordagem pedagógica.
            </p>
          </div>

          {/* Feature 3 */}
          <div className="flex flex-col items-start p-8 border border-gray-200 rounded-[2rem] hover:shadow-xl transition-shadow duration-300 bg-white">
            <div className="w-16 h-16 flex-shrink-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Criação de Conteúdo e Exercícios com IA</h3>
            <p className="mt-2 text-gray-600">
              Receba orientações para utilizar ferramentas de IA para gerar materiais didáticos e questões sob medida, tornando a preparação das aulas mais rápida e criativa.
            </p>
          </div>

          {/* Feature 4 */}
          <div className="flex flex-col items-start p-8 border border-gray-200 rounded-[2rem] hover:shadow-xl transition-shadow duration-300 bg-white">
            <div className="w-16 h-16 flex-shrink-0 bg-gradient-to-r from-blue-500 to-purple-600 rounded-3xl flex items-center justify-center mb-4">
              <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" className="h-8 w-8 text-white">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h2m2 4h6m-6 4h6m-6-8v8m0 0v8m0-8h8m-8 0H5" />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-gray-900">Otimização da Rotina Pedagógica</h3>
            <p className="mt-2 text-gray-600">
              Descubra como a IA pode ajudar a automatizar tarefas repetitivas, como organizar cronogramas e gerenciar a comunicação, liberando tempo para que você se dedique mais aos alunos.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}