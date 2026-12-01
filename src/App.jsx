import React, { useEffect, useState } from "react";
import MainApp from "./MainApp";

export default function App() {
  const [entered, setEntered] = useState(false);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    if (entered) return;

    const interval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setLoaded(true);
          return 100;
        }
        const next = Math.min(100, prev + Math.floor(Math.random() * 8) + 4);
        if (next >= 100) {
          clearInterval(interval);
          setLoaded(true);
          return 100;
        }
        return next;
      });
    }, 90);

    return () => clearInterval(interval);
  }, [entered]);

  if (entered) {
    return <MainApp />;
  }

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#050811] bg-grid-pattern text-white flex flex-col justify-between px-6 py-6 select-none">
      {/* Subtle ambient glow */}
      <div
        className="pointer-events-none absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[320px] rounded-full blur-3xl opacity-20"
        style={{
          background:
            "radial-gradient(circle, rgba(245,158,11,0.45) 0%, rgba(56,189,248,0.3) 55%, rgba(5,8,17,0) 80%)",
        }}
      />

      {/* Top right quick action */}
      <div className="relative z-10 flex w-full justify-end">
        <button
          type="button"
          onClick={() => setEntered(true)}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-semibold tracking-wider text-slate-200 hover:bg-white/[0.09] hover:border-white/25 transition"
        >
          <span>ENTRAR AGORA</span>
          <span aria-hidden="true">▷|</span>
        </button>
      </div>

      {/* Center introduction block */}
      <main className="relative z-10 mx-auto flex w-full max-w-2xl flex-col items-center text-center my-auto py-8">
        {/* Shield + QI emblem */}
        <div className="mb-7 relative flex items-center justify-center">
          <div className="w-24 h-28 flex items-center justify-center">
            <svg
              viewBox="0 0 120 140"
              className="w-full h-full drop-shadow-[0_0_24px_rgba(245,158,11,0.35)]"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <defs>
                <linearGradient id="shieldGrad" x1="15" y1="12" x2="105" y2="128" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FBBF24" />
                  <stop offset="55%" stopColor="#F59E0B" />
                  <stop offset="100%" stopColor="#38BDF8" />
                </linearGradient>
              </defs>
              {/* Small crown above shield */}
              <path
                d="M46 16L52 8L60 14L68 8L74 16H46Z"
                fill="#FBBF24"
              />
              {/* Shield outline & dark fill */}
              <path
                d="M22 26L60 16L98 26V66C98 96 78 117 60 126C42 117 22 96 22 66V26Z"
                fill="#070D1D"
                stroke="url(#shieldGrad)"
                strokeWidth="4.5"
                strokeLinejoin="round"
              />
              {/* Q letter */}
              <circle
                cx="50"
                cy="69"
                r="16"
                stroke="#38BDF8"
                strokeWidth="5.5"
              />
              <line
                x1="56"
                y1="75"
                x2="66"
                y2="86"
                stroke="#F59E0B"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
              {/* i letter */}
              <circle cx="77" cy="51" r="3.4" fill="#FBBF24" />
              <line
                x1="77"
                y1="60"
                x2="77"
                y2="84"
                stroke="#FFFFFF"
                strokeWidth="5.5"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        {/* Badge */}
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-amber-500/35 bg-amber-950/35 px-4 py-1.5 text-[11px] font-semibold tracking-[0.14em] text-amber-300 uppercase">
          <span>♛</span>
          <span>SUA JORNADA RUMO À APROVAÇÃO</span>
        </div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-4">
          <span className="text-white">QI </span>
          <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-sky-400 bg-clip-text text-transparent">
            APROVA
          </span>
        </h1>

        {/* Tagline */}
        <p className="text-base sm:text-lg font-semibold text-slate-100 mb-3">
          Domine a banca. Vença o desafio. Conquiste sua vaga.
        </p>

        {/* Description */}
        <p className="max-w-xl text-sm sm:text-base text-slate-400 leading-relaxed mb-10">
          Avance etapa por etapa de cima para baixo, estude resumos completos
          e resolva questões comentadas das maiores bancas do país.
        </p>

        {/* Progress bar + post-load ENTRAR AGORA button */}
        <div className="w-full max-w-md flex flex-col items-center">
          <div className="w-full flex items-center justify-between text-[11px] font-semibold tracking-[0.14em] uppercase mb-2.5">
            <span className="text-slate-400">
              {loaded ? "TRILHA DE APROVAÇÃO PRONTA" : "ORGANIZANDO TRILHA DE APROVAÇÃO..."}
            </span>
            <span className="text-amber-400">{progress}%</span>
          </div>

          <div className="w-full h-2 rounded-full bg-slate-800/90 overflow-hidden border border-white/5">
            <div
              className="h-full rounded-full transition-all duration-150 ease-out"
              style={{
                width: `${progress}%`,
                background: "linear-gradient(90deg, #6366F1 0%, #EC4899 50%, #F59E0B 100%)",
              }}
            />
          </div>

          {loaded && (
            <button
              type="button"
              onClick={() => setEntered(true)}
              className="mt-6 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-sky-400 px-7 py-3 text-xs sm:text-sm font-extrabold tracking-[0.12em] text-slate-950 shadow-[0_0_25px_rgba(251,191,36,0.35)] hover:brightness-110 active:scale-[0.99] transition"
            >
              ENTRAR AGORA
            </button>
          )}
        </div>
      </main>

      {/* Bottom spacer */}
      <div className="h-4" />
    </div>
  );
}
