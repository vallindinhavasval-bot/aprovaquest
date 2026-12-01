import React from 'react';
import { Trophy, Flame, LogIn, LogOut, Sparkles, CheckCircle2 } from 'lucide-react';
import { User } from 'firebase/auth';

interface HeaderProps {
  user: User | null;
  xp: number;
  streak: number;
  completedCount: number;
  totalPhases: number;
  onLogin: () => void;
  onLogout: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  user,
  xp,
  streak,
  completedCount,
  totalPhases,
  onLogin,
  onLogout,
}) => {
  const progressPct = Math.round((completedCount / totalPhases) * 100);

  return (
    <header className="sticky top-0 z-30 border-b border-slate-800 bg-slate-950/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 shadow-lg shadow-indigo-500/25">
            <Sparkles className="h-5 w-5 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="text-lg font-extrabold tracking-tight text-white">QI APROVA</h1>
              <span className="rounded-full bg-indigo-500/20 px-2 py-0.5 text-[11px] font-semibold text-indigo-300 border border-indigo-500/30">
                v8.0 FINAL
              </span>
            </div>
            <p className="text-xs text-slate-400">Trilha de 57 Fases • +1.000 Questões Comentadas</p>
          </div>
        </div>

        <div className="flex items-center gap-3 sm:gap-5">
          <div className="hidden md:flex items-center gap-2 rounded-lg bg-slate-900 px-3 py-1.5 border border-slate-800">
            <CheckCircle2 className="h-4 w-4 text-emerald-400" />
            <span className="text-xs font-semibold text-slate-200">
              {completedCount}/{totalPhases} fases ({progressPct}%)
            </span>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg bg-amber-500/10 px-3 py-1.5 border border-amber-500/20">
            <Trophy className="h-4 w-4 text-amber-400" />
            <span className="text-xs font-bold text-amber-300">{xp} XP</span>
          </div>

          <div className="flex items-center gap-1.5 rounded-lg bg-orange-500/10 px-3 py-1.5 border border-orange-500/20">
            <Flame className="h-4 w-4 text-orange-400" />
            <span className="text-xs font-bold text-orange-300">{streak}d</span>
          </div>

          {user ? (
            <div className="flex items-center gap-2">
              <img
                src={user.photoURL || 'https://ui-avatars.com/api/?name=Aluno'}
                alt={user.displayName || 'Aluno'}
                className="h-8 w-8 rounded-full border border-indigo-500"
              />
              <button
                onClick={onLogout}
                title="Sair"
                className="rounded-lg border border-slate-700 bg-slate-800 p-2 text-slate-300 hover:bg-slate-700 hover:text-white transition"
              >
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          ) : (
            <button
              onClick={onLogin}
              className="flex items-center gap-2 rounded-lg bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-indigo-500 transition shadow-md shadow-indigo-600/20"
            >
              <LogIn className="h-4 w-4" />
              <span>Entrar com Google</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
