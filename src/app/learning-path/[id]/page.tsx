'use client';
import { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface Content {
  subtitle: string;
  text: string;
  sources: string[];
}

interface QuizQuestion {
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

interface ModuleData {
  module_id: string;
  title: string;
  introduction: string;
  content: Content[];
  practical_activities: string[];
  quiz: {
    title: string;
    questions: QuizQuestion[];
  };
  nextStep: {
    title: string;
    text: string;
    linkText: string;
    linkHref: string;
  };
}

export default function LearningPathModule() {
  const params = useParams();
  const { id } = params;
  const [moduleData, setModuleData] = useState<ModuleData | null>(null);
  const [loading, setLoading] = useState(true);
  
  // Estado para gerenciar o quiz
  const [selectedAnswers, setSelectedAnswers] = useState<{ [key: number]: number | null }>({});
  const [showExplanation, setShowExplanation] = useState<{ [key: number]: boolean }>({});

  useEffect(() => {
    if (id) {
      fetch(`/_${id}.json`)
        .then((res) => res.json())
        .then((data) => {
          setModuleData(data);
          setLoading(false);
        })
        .catch((err) => {
          console.error("Failed to load module data:", err);
          setLoading(false);
        });
    }
  }, [id]);

  // Handler para o quiz
  const handleOptionChange = (questionIndex: number, optionIndex: number) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [questionIndex]: optionIndex
    }));
    // Exibe a explicação da resposta após a seleção
    setShowExplanation(prev => ({
      ...prev,
      [questionIndex]: true
    }));
  };

  if (loading) {
    return <div className="text-center py-24">Carregando conteúdo do módulo...</div>;
  }

  if (!moduleData) {
    return <div className="text-center py-24">Não foi possível carregar o conteúdo do módulo.</div>;
  }

  return (
    <div className="bg-gray-900 text-white min-h-screen">
      <div className="container mx-auto px-4 py-16">
        <div className="bg-gray-800 rounded-lg shadow-xl p-8">
          <h1 className="text-3xl md:text-4xl font-extrabold mb-4 text-indigo-400">{moduleData.title}</h1>
          <div className="prose prose-invert max-w-none text-lg text-gray-300 mb-8">
            <ReactMarkdown remarkPlugins={[remarkGfm]}>
              {moduleData.introduction}
            </ReactMarkdown>
          </div>

          {moduleData.content.map((item, index) => (
            <div key={index} className="mb-8">
              <h2 className="text-2xl font-bold mb-3 text-indigo-300">{item.subtitle}</h2>
              <div className="prose prose-invert max-w-none">
                <ReactMarkdown remarkPlugins={[remarkGfm]}>
                  {item.text}
                </ReactMarkdown>
              </div>
              <div className="mt-4">
                <h3 className="font-semibold text-gray-300">Fontes e Referências:</h3>
                <ul className="list-disc list-inside text-gray-400 text-sm">
                  {item.sources.map((source, s_index) => (
                    <li key={s_index}>{source}</li>
                  ))}
                </ul>
              </div>
            </div>
          ))}

          <div className="my-12">
            <h2 className="text-2xl font-bold mb-3 text-indigo-300">Atividades Práticas</h2>
            <ul className="list-disc list-inside space-y-2 text-gray-300">
              {moduleData.practical_activities.map((activity, index) => (
                <li key={index} className="prose prose-invert max-w-none">
                  <ReactMarkdown remarkPlugins={[remarkGfm]}>
                    {activity}
                  </ReactMarkdown>
                </li>
              ))}
            </ul>
          </div>

          <div className="my-12 bg-gray-900 p-6 rounded-lg">
            <h2 className="text-2xl font-bold mb-4 text-center text-indigo-300">{moduleData.quiz.title}</h2>
            {moduleData.quiz.questions.map((q, index) => (
              <div key={index} className="mb-6">
                <p className="font-semibold mb-2">{index + 1}. {q.question}</p>
                <div className="space-y-2">
                  {q.options.map((option, o_index) => (
                    <label 
                      key={o_index} 
                      className={`flex items-center p-2 rounded-md transition-colors cursor-pointer ${
                        selectedAnswers[index] === o_index
                          ? o_index === q.correct
                            ? 'bg-green-600 text-white'
                            : 'bg-red-600 text-white'
                          : 'bg-gray-800 hover:bg-gray-700'
                      }`}
                    >
                      <input 
                        type="radio" 
                        name={`question-${index}`} 
                        value={o_index} 
                        checked={selectedAnswers[index] === o_index}
                        onChange={() => handleOptionChange(index, o_index)}
                        className="mr-3"
                      />
                      {option}
                    </label>
                  ))}
                </div>
                {/* Mostra a explicação somente se uma opção foi selecionada */}
                {showExplanation[index] && (
                  <div className="mt-4 p-4 bg-gray-700 rounded-md text-sm">
                    <p className={`font-semibold ${selectedAnswers[index] === q.correct ? 'text-green-400' : 'text-red-400'}`}>
                      {selectedAnswers[index] === q.correct ? 'Resposta Correta:' : 'Resposta Incorreta:'}
                    </p>
                    <p className="text-gray-300">{q.explanation}</p>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="text-center mt-12">
            <h2 className="text-2xl font-bold text-indigo-300">{moduleData.nextStep.title}</h2>
            <p className="text-gray-400 my-2">{moduleData.nextStep.text}</p>
            <Link href={moduleData.nextStep.linkHref} className="text-indigo-400 hover:text-indigo-300 font-semibold">
              {moduleData.nextStep.linkText} &rarr;
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}