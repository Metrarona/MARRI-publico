import Image from "next/image";
import Features from "./components/features";
import Action from "./components/action";
import Footer from "./components/footer";


export default function Home() {
  return (
    <div className="min-h-screen bg-[rgb(216,216,220)] flex flex-col items-center justify-start p-6 sm:p-8">

      {/* Seção Principal - Hero */}
      <main className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center py-16 px-4">
        {/* Coluna Esquerda - Texto */}
        <div className="space-y-8 text-left">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-gray-900">
            Transforme sua prática pedagógica com
            <span className="block mt-2 text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-purple-600 leading-normal">
              Inteligência Artificial
            </span>
          </h1>
          <p className="text-lg text-gray-600 max-w-xl">
            A MARRI oferece uma plataforma intuitiva e poderosa para professores que desejam integrar IA em sala de aula.
          </p>
        </div>

        {/* Coluna Direita - Ilustração */}
        <div className="flex justify-center">
          <div className="relative w-[500px] h-[450px] md:w-[600px] md:h-[550px]">
            <Image
              src="/imgs/logo-marri.png"
              alt="MARRI - Estude Explorando"
              fill
              style={{ objectFit: "contain" }}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
            />
          </div>
        </div>
      </main>

      {/* Seção de Recursos */}
      <Features />
<div className="my-16 md:my-24"></div>
      <Action />

    </div>
  );
}