import { useState } from "react";
import Dashboard from "./Dashboard";

function App() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (isLoggedIn) {
    return <Dashboard />;
  }

  return (
    <div className="w-screen h-screen bg-gradient-to-br from-[#b8d1f3] via-[var(--color-orkut-bg)] to-[#e8b7d5] flex flex-col justify-between items-center p-6 font-sans antialiased selection:bg-[var(--color-orkut-pink)] selection:text-white overflow-hidden">
      {/* Container Principal Expandido */}
      <div className="w-full max-w-7xl min-h-[75vh] bg-white/80 backdrop-blur-md rounded-3xl shadow-[0_30px_70px_rgba(80,137,219,0.18)] overflow-hidden my-auto grid grid-cols-1 md:grid-cols-12 border border-white/70 transition-all duration-300">
        {/* LADO ESQUERDO: O Super Branding */}
        <div className="md:col-span-6 flex flex-col justify-center items-center p-16 text-center bg-gradient-to-br from-white/50 to-blue-50/30 border-b md:border-b-0 md:border-r border-white/50">
          {/* Logo Absurdamente Gigante */}
          <h1 className="text-8xl md:text-9xl font-black tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-[var(--color-orkut-blue)] to-[var(--color-orkut-pink)] drop-shadow-md select-none hover:scale-[1.02] transition-transform duration-300">
            orkut
          </h1>

          {/* Slogan Minimalista com Badges */}
          <div className="mt-12 flex flex-wrap justify-center items-center gap-4 text-base font-bold tracking-wider uppercase text-gray-500/80">
            <span className="px-4 py-1.5 bg-white rounded-full shadow-md border border-blue-100/40 text-[var(--color-orkut-blue)] transition-all hover:shadow-lg">
              Conecte
            </span>
            <span className="text-gray-300 text-lg">•</span>
            <span className="px-4 py-1.5 bg-white rounded-full shadow-md border border-blue-100/40 text-[var(--color-orkut-pink)] transition-all hover:shadow-lg">
              Conheça
            </span>
            <span className="text-gray-300 text-lg">•</span>
            <span className="px-4 py-1.5 bg-white rounded-full shadow-md border border-blue-100/40 text-gray-600 transition-all hover:shadow-lg">
              Compartilhe
            </span>
          </div>
        </div>

        {/* LADO DIREITO: Formulário de Login */}
        <div className="md:col-span-6 p-16 flex flex-col justify-center bg-white/40">
          <div className="w-full max-w-md mx-auto space-y-8">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-black text-gray-800 tracking-tight">
                Bem-vindo de volta!
              </h2>
              <p className="text-sm font-medium text-gray-500">
                Acesse sua conta para ver seus recados e comunidades
              </p>
            </div>

            <form onSubmit={handleLogin} className="space-y-5">
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-600 tracking-wide uppercase ml-1">
                  E-mail
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="seuemail@provedor.com"
                  className="w-full px-5 py-3.5 text-base bg-white border border-gray-200/80 rounded-2xl shadow-inner focus:outline-none focus:ring-4 focus:ring-[var(--color-orkut-blue)]/20 focus:border-[var(--color-orkut-blue)] focus:bg-white transition-all text-gray-700 placeholder-gray-400"
                  required
                />
              </div>

              <div className="space-y-1.5">
                <label className="text-xs font-bold text-gray-600 tracking-wide uppercase ml-1">
                  Senha
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full px-5 py-3.5 text-base bg-white border border-gray-200/80 rounded-2xl shadow-inner focus:outline-none focus:ring-4 focus:ring-[var(--color-orkut-blue)]/20 focus:border-[var(--color-orkut-blue)] focus:bg-white transition-all text-gray-700 placeholder-gray-400"
                  required
                />
              </div>

              {/* Botão de Login com o Gradiente do Logo */}
              <div className="pt-4 flex justify-center">
                <button
                  type="submit"
                  className="w-full px-10 py-4 bg-gradient-to-r from-[var(--color-orkut-blue)] to-[var(--color-orkut-pink)] hover:opacity-95 text-white font-black text-base rounded-2xl shadow-[0_10px_25px_rgba(237,37,144,0.25)] hover:shadow-[0_15px_35px_rgba(237,37,144,0.35)] hover:scale-[1.01] active:scale-[0.99] transition-all duration-200 cursor-pointer text-center tracking-wide"
                >
                  Entrar na minha conta
                </button>
              </div>
            </form>

            {/* Link de Cadastro */}
            <div className="space-y-3 pt-6 border-t border-gray-200/60 text-center text-sm">
              <div className="bg-gradient-to-r from-blue-50/40 to-pink-50/40 p-4 rounded-2xl border border-gray-100/80 shadow-sm">
                <span className="text-gray-500 font-medium">
                  Novo por aqui?{" "}
                </span>
                <a
                  href="#"
                  className="font-bold text-[var(--color-orkut-pink)] hover:underline ml-1"
                >
                  Criar um perfil agora
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* RODAPÉ DO SITE */}
      <footer className="w-full max-w-4xl text-[11px] text-gray-500/80 font-medium text-center py-4 border-t border-white/30 shrink-0">
        <p>© 2026 Orkut | Sobre | Segurança | Diretrizes | Termos de Uso</p>
      </footer>
    </div>
  );
}

export default App;
