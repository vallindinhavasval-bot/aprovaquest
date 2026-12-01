import React from "react";

export default function MainApp() {
  return (
    <div className="min-h-screen bg-[#050811] bg-grid-pattern text-white px-6 py-10">
      <div className="mx-auto max-w-4xl">
        <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-8">
          <p className="text-xs font-semibold uppercase tracking-widest text-amber-400 mb-2">
            QI APROVA • TRILHA DE ESTUDOS
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold mb-3">
            Bem-vindo à sua trilha de aprovação
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            Avance etapa por etapa de cima para baixo, acesse resumos completos e pratique com questões comentadas.
          </p>
        </div>
      </div>
    </div>
  );
}
