import { useState } from "react";

interface CommunityPageProps {
  onBack: () => void;
}

export default function CommunityPage({ onBack }: CommunityPageProps) {
  const [joined, setJoined] = useState(false);
  const [activeCarouselIndex, setActiveCarouselIndex] = useState(0);

  const relatedCommunities = [
    {
      name: "Odeio bateria do iOS 19",
      img: "https://images.unsplash.com/photo-1616348436168-de43ad0db179?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Importadores de Miami ✈️",
      img: "https://images.unsplash.com/photo-1522083165195-342750297f4e?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Case de Veludo Só Origi",
      img: "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Apple Watch no braço esquerdo",
      img: "https://images.unsplash.com/photo-1434494878577-86c23bcb06b9?w=300&auto=format&fit=crop&q=80",
    },
  ];

  const forumTopics = [
    {
      title: "iPhone 18 Pro Max vale a pena em 2026 ou espero o 19?",
      author: "Enzo Trussardi",
      replies: 342,
      date: "Hoje, 14:20",
    },
    {
      title: "Mala extraviada vinda de Orlando com 15 Pro Max, o que fazer?",
      author: "Valentina",
      replies: 89,
      date: "Ontem, 19:05",
    },
    {
      title: "Bug bizarro na ilha dinâmica do iOS 19.4",
      author: "Lukinhas",
      replies: 12,
      date: "25 Mai",
    },
    {
      title:
        "Qual a porcentagem da bateria de vocês? (A minha caiu pra 99% e tô chorando)",
      author: "Beca",
      replies: 1205,
      date: "22 Mai",
    },
  ];

  const handleNextRelated = () => {
    setActiveCarouselIndex((prev) => (prev + 1) % relatedCommunities.length);
  };

  return (
    <div className="w-full h-full flex flex-col bg-gradient-to-b from-transparent to-white/10 animate-fade-in text-xs text-gray-700">
      <div className="mb-4 flex items-center">
        <button
          onClick={onBack}
          className="text-gray-500 hover:text-[var(--color-orkut-blue)] font-bold flex items-center gap-1.5 transition-colors cursor-pointer"
        >
          ← Voltar para o Feed
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-3 space-y-4">
          <div className="bg-white rounded-3xl p-4 border border-gray-100 shadow-[0_10px_25px_rgba(0,0,0,0.01)] text-center">
            <div className="w-full h-44 rounded-2xl overflow-hidden shadow-inner border border-gray-100 mb-4">
              <img
                src="https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&auto=format&fit=crop&q=80"
                alt="Só quem ama iPhone"
                className="w-full h-full object-cover"
              />
            </div>
            <h2 className="font-extrabold text-sm text-gray-800 tracking-tight leading-tight">
              Só quem ama iPhone
            </h2>
            <p className="text-[10px] text-gray-400 font-bold tracking-wide uppercase mt-1">
              1.204.850 membros
            </p>

            {/* Botão Dinâmico de Participar */}
            <button
              onClick={() => setJoined(!joined)}
              className={`w-full mt-4 py-2 rounded-xl text-xs font-bold shadow-sm transition-all cursor-pointer ${
                joined
                  ? "bg-gray-100 text-gray-500 border border-gray-200"
                  : "bg-gradient-to-r from-[var(--color-orkut-blue)] to-[var(--color-orkut-pink)] text-white hover:opacity-95"
              }`}
            >
              {joined ? "✓ Membro" : "Participar da comunidade"}
            </button>
          </div>
        </div>

        {/* COLUNA CENTRAL: Informações Gerais e Fórum */}
        <div className="lg:col-span-6 space-y-6">
          <div className="bg-gradient-to-br from-pink-50/50 to-white rounded-3xl p-6 border border-pink-200/20 shadow-[0_10px_30px_rgba(0,0,0,0.01)] space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <h1 className="text-xl font-black text-gray-800 tracking-tight">
                Só quem ama iPhone
              </h1>
              <span className="text-[10px] font-bold px-2 py-0.5 bg-pink-100 text-[var(--color-orkut-pink)] rounded-full">
                Particular
              </span>
            </div>

            {/* Metadados Estilo Tabela do Orkut Antigo mas Minimalista */}
            <div className="grid grid-cols-2 gap-x-4 gap-y-2 text-[11px] text-gray-500 font-medium">
              <p>
                <span className="font-bold text-gray-400 uppercase text-[9px] block">
                  Idioma:
                </span>{" "}
                Português (Brasil)
              </p>
              <p>
                <span className="font-bold text-gray-400 uppercase text-[9px] block">
                  Criada em:
                </span>{" "}
                24/02/2024
              </p>
              <p>
                <span className="font-bold text-gray-400 uppercase text-[9px] block">
                  Dono:
                </span>{" "}
                Proprietário Oculto
              </p>
              <p>
                <span className="font-bold text-gray-400 uppercase text-[9px] block">
                  Visível por:
                </span>{" "}
                Apenas Membros
              </p>
            </div>

            <p className="text-xs text-gray-600 leading-relaxed font-medium pt-2 border-t border-gray-100/60">
              Comunidade exclusiva voltada para quem não aceita menos que caixas
              lacradas, cabos reforçados e o ecossistema perfeito rodando liso.
              Se você usa o celular sem capinha ou discute por causa de
              carregador na tomada, mude de ecosfera. 📱✨
            </p>
          </div>

          {/* FÓRUM DE DISCUSSÃO */}
          <div className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_10px_30px_rgba(0,0,0,0.01)] space-y-4">
            <div className="flex justify-between items-center border-b border-gray-100 pb-2">
              <h3 className="font-extrabold text-gray-800 text-sm tracking-tight">
                Fórum de Discussões
              </h3>
              <button className="px-3 py-1 bg-gray-50 hover:bg-gray-100 text-[11px] font-bold text-[var(--color-orkut-blue)] rounded-xl border border-gray-200/50 cursor-pointer transition-colors">
                + Novo Tópico
              </button>
            </div>

            {/* Lista de Tópicos */}
            <div className="divide-y divide-gray-100">
              {forumTopics.map((topic, index) => (
                <div
                  key={index}
                  className="py-3 first:pt-0 last:pb-0 group cursor-pointer flex justify-between items-center gap-4"
                >
                  <div className="space-y-0.5 max-w-[80%]">
                    <h4 className="font-bold text-xs text-gray-800 group-hover:text-[var(--color-orkut-blue)] transition-colors line-clamp-1">
                      📄 {topic.title}
                    </h4>
                    <p className="text-[10px] text-gray-400 font-medium">
                      Por{" "}
                      <span className="text-gray-600 font-bold">
                        {topic.author}
                      </span>{" "}
                      • {topic.date}
                    </p>
                  </div>
                  <div className="text-right shrink-0">
                    <span className="px-2 py-0.5 bg-gray-100 text-gray-500 font-bold text-[10px] rounded-full">
                      💬 {topic.replies}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA: Comunidades Relacionadas em Pilha 3D */}
        <div className="lg:col-span-3">
          <div className="bg-white/80 backdrop-blur-md rounded-3xl p-5 border border-white/60 shadow-[0_10px_30px_rgba(0,0,0,0.02)] flex flex-col justify-between min-h-[360px]">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-sm text-gray-800 tracking-tight uppercase">
                Relacionadas
              </span>
            </div>

            {/* Pilha de Cards de Relacionadas */}
            <div className="flex-1 flex items-center justify-center relative my-2 h-48">
              {relatedCommunities.map((item, index) => {
                let offset = index - activeCarouselIndex;
                if (offset < 0) offset += relatedCommunities.length;
                const isVisible = offset === 0 || offset === 1 || offset === 2;
                if (!isVisible) return null;

                return (
                  <div
                    key={index}
                    style={{
                      transform: `translateX(${offset * 14}px) scale(${1 - offset * 0.06})`,
                      zIndex: relatedCommunities.length - offset,
                    }}
                    className={`absolute w-40 h-48 bg-white rounded-2xl border border-gray-200/60 shadow-[0_12px_25px_rgba(0,0,0,0.05)] p-3 flex flex-col items-center justify-between transition-all duration-500 ease-out ${
                      offset === 0
                        ? "opacity-100"
                        : "opacity-50 pointer-events-none"
                    }`}
                  >
                    <div className="w-full h-32 rounded-xl overflow-hidden shadow-inner border border-gray-100">
                      <img
                        src={item.img}
                        alt={item.name}
                        className="w-full h-full object-cover select-none"
                      />
                    </div>
                    <span className="text-[11px] font-bold text-gray-800 text-center line-clamp-1 w-full tracking-tight pb-0.5">
                      {item.name}
                    </span>
                  </div>
                );
              })}
            </div>

            {/* Controles do Carrossel */}
            <div className="flex justify-end pt-2 border-t border-gray-100">
              <button
                onClick={handleNextRelated}
                className="w-8 h-8 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-700 flex items-center justify-center font-bold text-xs shadow-sm cursor-pointer transition-colors"
              >
                →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
