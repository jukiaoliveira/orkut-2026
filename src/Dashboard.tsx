import { useState } from "react";
import CommunityPage from "./CommunityPage";

interface DataItem {
  name: string;
  img: string;
}

interface AppleCarouselProps {
  title: string;
  count: number;
  items: DataItem[];
  showSearch?: boolean;
  onItemClick?: (name: string) => void;
}

function AppleCarousel({
  title,
  count,
  items,
  showSearch = false,
  onItemClick,
}: AppleCarouselProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [searchTerm, setSearchTerm] = useState("");

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % displayItems.length);
  };

  const handlePrev = () => {
    setActiveIndex(
      (prev) => (prev - 1 + displayItems.length) % displayItems.length,
    );
  };

  const filteredItems = items.filter((item) =>
    item.name.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const displayItems = filteredItems.length > 0 ? filteredItems : items;

  return (
    <div className="relative bg-gradient-to-b from-white to-blue-50/20 backdrop-blur-md rounded-3xl p-6 border border-white/60 shadow-[0_15px_35px_rgba(0,0,0,0.02)] flex flex-col justify-between min-h-[480px] group/carousel hover:border-[var(--color-orkut-blue)]/30 transition-all duration-300">
      <div className="space-y-3 shrink-0 z-10">
        <div className="flex justify-between items-center">
          <span className="font-black text-sm tracking-tight uppercase bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-orkut-blue)] via-purple-600 to-[var(--color-orkut-pink)]">
            {title} ({count})
          </span>
          <span className="text-xs font-bold text-[var(--color-orkut-blue)] hover:text-[var(--color-orkut-pink)] hover:underline cursor-pointer transition-colors">
            Ver Todos
          </span>
        </div>

        {showSearch && (
          <input
            type="text"
            placeholder="Procurar comunidade..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 text-xs bg-white/80 border border-gray-200/60 rounded-xl focus:outline-none focus:bg-white focus:ring-2 focus:ring-[var(--color-orkut-blue)]/20 focus:border-[var(--color-orkut-blue)]/40 transition-all text-gray-700 placeholder-gray-400 shadow-sm"
          />
        )}
      </div>

      {/* ÁREA CENTRAL: CARROSSEL ESTILO COVERFLOW BIDIRECIONAL */}
      <div className="flex-1 flex items-center justify-center relative my-4 h-64">
        <button
          onClick={handlePrev}
          className="absolute left-0 z-50 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md text-gray-800 border border-gray-200/80 shadow-lg hover:bg-gradient-to-r hover:from-[var(--color-orkut-blue)] hover:to-[var(--color-orkut-pink)] hover:text-white flex items-center justify-center font-black text-lg transition-all opacity-0 group-hover/carousel:opacity-100 scale-90 group-hover/carousel:scale-100 cursor-pointer active:scale-95"
        >
          ←
        </button>

        {/* Palco dos Cards Espalhas nas Duas Direções */}
        <div className="relative w-48 h-56 flex items-center justify-center">
          {displayItems.map((item, index) => {
            let diff = index - activeIndex;

            // Ajustes para carrossel infinito circular
            if (diff < -Math.floor(displayItems.length / 2))
              diff += displayItems.length;
            if (diff > Math.floor(displayItems.length / 2))
              diff -= displayItems.length;

            const isVisible = diff === 0 || diff === -1 || diff === 1;
            if (!isVisible) return null;

            let transformStyles = "";
            if (diff === 0) {
              transformStyles =
                "translate-x-0 scale-100 rotate-0 opacity-100 z-30 shadow-[0_20px_45px_rgba(80,137,219,0.18)] border-[var(--color-orkut-blue)]/20";
            } else if (diff === -1) {
              transformStyles =
                "-translate-x-20 scale-88 -rotate-6 opacity-60 z-10 pointer-events-none";
            } else if (diff === 1) {
              transformStyles =
                "translate-x-20 scale-88 rotate-6 opacity-60 z-10 pointer-events-none";
            }

            return (
              <div
                key={index}
                onClick={() =>
                  diff === 0 && onItemClick && onItemClick(item.name)
                }
                className={`absolute w-48 h-56 bg-white rounded-2xl border border-gray-200/80 p-3 flex flex-col items-center justify-between transition-all duration-500 ease-out ${transformStyles} ${
                  diff === 0 ? "cursor-pointer" : ""
                }`}
              >
                <div className="w-full h-40 rounded-xl overflow-hidden shadow-inner border border-gray-100 relative">
                  <img
                    src={item.img}
                    alt={item.name}
                    className="w-full h-full object-cover select-none"
                  />
                  {diff === 0 && (
                    <div className="absolute inset-0 bg-gradient-to-t from-black/10 via-transparent to-transparent opacity-40 pointer-events-none" />
                  )}
                </div>
                <span className="text-xs font-extrabold text-gray-800 text-center truncate w-full tracking-tight pt-1">
                  {item.name}
                </span>
              </div>
            );
          })}
        </div>

        {/* Seta Direita Gigante Flutuante */}
        <button
          onClick={handleNext}
          className="absolute right-0 z-50 w-12 h-12 rounded-full bg-white/80 backdrop-blur-md text-gray-800 border border-gray-200/80 shadow-lg hover:bg-gradient-to-r hover:from-[var(--color-orkut-blue)] hover:to-[var(--color-orkut-pink)] hover:text-white flex items-center justify-center font-black text-lg transition-all opacity-0 group-hover/carousel:opacity-100 scale-90 group-hover/carousel:scale-100 cursor-pointer active:scale-95"
        >
          →
        </button>
      </div>

      {/* Linha Indicadora de Progresso Colorida */}
      <div className="flex flex-col gap-1.5 pt-3 border-t border-gray-100 shrink-0 z-10">
        <div className="flex justify-between items-center text-[10px] font-black text-gray-400 tracking-wider">
          <span>{title.toUpperCase()} MAP</span>
          <span className="bg-gradient-to-r from-[var(--color-orkut-blue)] to-[var(--color-orkut-pink)] bg-clip-text text-transparent font-extrabold">
            {activeIndex + 1} DE {displayItems.length}
          </span>
        </div>
        <div className="w-full h-1.5 bg-gray-100 rounded-full overflow-hidden">
          <div
            style={{
              width: `${((activeIndex + 1) / displayItems.length) * 100}%`,
            }}
            className="h-full bg-gradient-to-r from-[var(--color-orkut-blue)] via-purple-500 to-[var(--color-orkut-pink)] transition-all duration-300"
          />
        </div>
      </div>
    </div>
  );
}

export default function Dashboard() {
  const [activeView, setActiveView] = useState<"feed" | "iphone_community">(
    "feed",
  );

  const friends = [
    {
      name: "Valentina",
      img: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Pá",
      img: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Fê",
      img: "https://images.unsplash.com/photo-1393860139933-424065711516?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Nogueira",
      img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Vic",
      img: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=300&auto=format&fit=crop&q=80",
    },
  ];

  const communities = [
    {
      name: "Só quem ama iPhone",
      img: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Tropa do PS5 🎮",
      img: "https://images.unsplash.com/photo-1606144042614-b2417e99c4e3?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Farmadores de Aura ✨",
      img: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?w=300&auto=format&fit=crop&q=80",
    },
    {
      name: "Só quem faz o 67 💸",
      img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&auto=format&fit=crop&q=80",
    },
  ];

  const posts = [
    {
      author: "Enzo Trussardi",
      avatar:
        "https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=150&auto=format&fit=crop&q=80",
      time: "Há 10 min",
      content:
        "Acabei de fechar mais um drop de moletom oversized estonado. R$ 750 a peça na pré-venda. Só quem tem a estética aprovada vai receber o convite da WL na DM. Sem choradeira.",
      likes: 142,
      comments: 28,
    },
    {
      author: "Valentina",
      avatar:
        "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80",
      time: "Há 1 hora",
      content:
        "Gente, sério, quem joga Beach Tennis quinta-feira às 10h da manhã e reclama do sol claramente perdeu o senso de estética e está com a aura negativa. Melhorem.",
      likes: 89,
      comments: 14,
    },
    {
      author: "Nogueira",
      avatar:
        "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80",
      time: "Há 3 horas",
      content:
        "Mais um dia farmando pontos no 67 e vendo a galera CLT chorar no app vizinho porque o busão atrasou. O segredo é network e berma de linho.",
      likes: 211,
      comments: 54,
    },
  ];

  const handleCommunityClick = (name: string) => {
    if (name === "Só quem ama iPhone") {
      setActiveView("iphone_community");
    }
  };

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-[#e1ecfa] via-[#f4e6f0] to-[#fbf1f6] text-gray-900 font-sans flex flex-col overflow-hidden antialiased">
      {/* NAVBAR */}
      <header className="h-14 bg-white/60 backdrop-blur-xl border-b border-gray-200/60 px-6 flex items-center justify-between z-50 shrink-0 shadow-sm">
        <div className="flex items-center gap-8">
          <span
            onClick={() => setActiveView("feed")}
            className="text-xl font-black tracking-tighter bg-clip-text text-transparent bg-gradient-to-r from-[var(--color-orkut-blue)] to-[var(--color-orkut-pink)] cursor-pointer"
          >
            orkut
          </span>
          <nav className="hidden md:flex gap-6 text-[13px] font-semibold text-gray-500">
            <span
              onClick={() => setActiveView("feed")}
              className={`cursor-pointer pb-3 pt-3 ${activeView === "feed" ? "text-gray-900 border-b-2 border-[var(--color-orkut-blue)]" : "hover:text-gray-900"}`}
            >
              Feed
            </span>
            <span className="hover:text-gray-900 cursor-pointer transition-colors pb-3 pt-3">
              Comunidades
            </span>
            <span className="hover:text-gray-900 cursor-pointer transition-colors pb-3 pt-3">
              Scraps
            </span>
          </nav>
        </div>

        <div className="relative flex items-center">
          <input
            type="text"
            placeholder="Buscar ecossistema..."
            className="px-4 py-1.5 pl-9 text-xs bg-gray-200/40 border border-transparent rounded-full focus:outline-none focus:bg-white focus:border-gray-200 w-48 md:w-64 transition-all text-gray-700"
          />
          <span className="absolute left-3 text-gray-400 text-xs">🔍</span>
        </div>
      </header>

      {/* VIEWPORT CONTAINER PRINCIPAL */}
      <div className="flex flex-1 overflow-hidden">
        {/* 1. SIDEBAR LATERAL ESQUERDA ALARGADA PARA w-80 (Foto Livre para Crescer) */}
        <aside className="w-80 bg-white/40 backdrop-blur-lg border-r border-gray-200/40 p-6 flex flex-col justify-between shrink-0 hidden lg:flex">
          <div className="space-y-6">
            {/* Foto de Perfil Expandida e Imponente */}
            <div className="flex flex-col items-center text-center">
              <div className="w-44 h-44 rounded-[2.5rem] overflow-hidden shadow-[0_25px_50px_rgba(0,0,0,0.15)] border-4 border-white mb-4 relative group transition-all duration-300 hover:scale-105 hover:shadow-[0_30px_60px_rgba(80,137,219,0.25)]">
                <img
                  src="https://images.unsplash.com/photo-1600486913747-55e5470d6f40?w=300&auto=format&fit=crop&q=80"
                  alt="Enzo"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-tr from-[var(--color-orkut-blue)]/10 to-[var(--color-orkut-pink)]/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <h2 className="font-black text-xl text-gray-800 tracking-tight">
                Enzo Trussardi
              </h2>
              <span className="text-[10px] font-black tracking-wider uppercase text-white bg-gradient-to-r from-[var(--color-orkut-blue)] to-[var(--color-orkut-pink)] px-3 py-1 rounded-full mt-2 shadow-md">
                Premium Verified
              </span>
            </div>

            <div className="space-y-1">
              <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wider px-3 block mb-2">
                Navegação
              </span>
              <button
                onClick={() => setActiveView("feed")}
                className={`w-full text-left px-4 py-2.5 rounded-xl border border-blue-200/40 shadow-sm text-xs flex justify-between items-center font-bold ${activeView === "feed" ? "bg-gradient-to-r from-blue-500/10 to-blue-600/5 text-[var(--color-orkut-blue)]" : "text-gray-600 bg-white/20"}`}
              >
                <span>Meu Perfil</span> 👤
              </button>
              <button className="w-full text-left px-4 py-2.5 text-gray-600 hover:bg-white/50 hover:text-gray-900 rounded-xl text-xs flex justify-between items-center transition-all font-medium">
                <span>Mensagens (Scraps)</span>{" "}
                <span className="px-2 py-0.5 bg-[var(--color-orkut-pink)] text-white font-bold text-[10px] rounded-full shadow-sm">
                  42
                </span>
              </button>
              <button className="w-full text-left px-4 py-2.5 text-gray-600 hover:bg-white/50 hover:text-gray-900 rounded-xl text-xs flex justify-between items-center transition-all font-medium">
                <span>Álbuns Digitais</span> 📸
              </button>
            </div>
          </div>

          <div className="pt-4 border-t border-gray-200/50">
            <button className="w-full text-left px-4 py-2.5 text-gray-500 hover:bg-red-50 hover:text-red-600 rounded-xl text-xs font-bold flex justify-between items-center transition-all cursor-pointer">
              <span>Ajustes & Privacidade</span> ⚙️
            </button>
          </div>
        </aside>

        {/* ÁREA DE CONTEÚDO CENTRAL */}
        <main className="flex-1 p-6 overflow-y-auto bg-gradient-to-b from-transparent to-white/20">
          {activeView === "feed" ? (
            <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 h-full items-start">
              <div className="xl:col-span-7 space-y-6">
                <div className="bg-gradient-to-br from-blue-50/70 to-white rounded-3xl p-6 border border-blue-200/30 shadow-[0_10px_30px_rgba(0,0,0,0.01)] space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-xl">✨</span>
                      <h3 className="font-bold text-gray-800 text-sm tracking-tight">
                        Status de Conexão
                      </h3>
                    </div>
                    <button className="px-3 py-1 bg-gradient-to-r from-[var(--color-orkut-blue)] to-[#4279cb] text-white text-[11px] font-bold rounded-full shadow-md hover:opacity-90 active:scale-95 transition-all cursor-pointer">
                      + Add Friends
                    </button>
                  </div>
                  <p className="text-sm font-semibold italic text-gray-700 leading-relaxed pl-4 border-l-2 border-[var(--color-orkut-blue)]">
                    "Focando no estofado, farmando aura e ignorando a quebra de
                    expectativa. 💸✨"
                  </p>

                  <div className="grid grid-cols-3 gap-3 pt-1">
                    <div className="bg-white/80 p-3 rounded-2xl border border-gray-100 text-center shadow-sm">
                      <span className="block text-sm mb-0.5">⭐⭐⭐⭐•</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                        Confiável
                      </span>
                    </div>
                    <div className="bg-white/80 p-3 rounded-2xl border border-gray-100 text-center shadow-sm">
                      <span className="block text-sm mb-0.5">🧊🧊🧊🧊•</span>
                      <span className="text-[10px] font-bold text-gray-400 uppercase tracking-wide">
                        Legal (Ice)
                      </span>
                    </div>
                    <div className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 p-3 rounded-2xl border border-purple-200/30 text-center shadow-sm">
                      <span className="block font-black text-purple-600 text-sm mb-0.5">
                        +99.4%
                      </span>
                      <span className="text-[10px] font-bold text-purple-500 uppercase tracking-wide">
                        Aura Rating
                      </span>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-xs font-bold text-gray-400 uppercase tracking-wider ml-2">
                    Pensamentos Recentes (Feed)
                  </h3>
                  {posts.map((post, index) => (
                    <div
                      key={index}
                      className="bg-white rounded-3xl p-5 border border-gray-100 shadow-[0_10px_25px_rgba(0,0,0,0.01)] space-y-3 hover:shadow-md transition-shadow"
                    >
                      <div className="flex justify-between items-center">
                        <div className="flex items-center gap-3">
                          <img
                            src={post.avatar}
                            alt={post.author}
                            className="w-10 h-10 rounded-xl object-cover border border-gray-100"
                          />
                          <div>
                            <h4 className="font-bold text-xs text-gray-800">
                              {post.author}
                            </h4>
                            <span className="text-[10px] text-gray-400 font-medium">
                              {post.time}
                            </span>
                          </div>
                        </div>
                      </div>
                      <p className="text-xs text-gray-600 leading-relaxed font-medium">
                        {post.content}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* LADO DIREITO: CARROSSEIS ATUALIZADOS */}
              <div className="xl:col-span-5 space-y-6">
                <AppleCarousel
                  title="amigos"
                  count={friends.length * 42}
                  items={friends}
                />
                <AppleCarousel
                  title="comunidades"
                  count={communities.length + 13}
                  items={communities}
                  showSearch={true}
                  onItemClick={handleCommunityClick}
                />
              </div>
            </div>
          ) : (
            <CommunityPage onBack={() => setActiveView("feed")} />
          )}
        </main>
      </div>
    </div>
  );
}
