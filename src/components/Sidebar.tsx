import React from 'react';
import {
  Layers,
  BookOpen,
  Swords,
  BarChart3,
  User as UserIcon,
  LogIn,
  Play,
  Volume2,
  VolumeX,
  ShieldCheck,
} from 'lucide-react';

export type NavTab = 'trilha' | 'resumos' | 'erros' | 'desempenho' | 'conta';

interface SidebarProps {
  activeTab: NavTab;
  onSelectTab: (tab: NavTab) => void;
  wrongCount: number;
  soundEnabled: boolean;
  onToggleSound: () => void;
  onOpenIntro: () => void;
  userEmail?: string | null;
}

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onSelectTab,
  wrongCount,
  soundEnabled,
  onToggleSound,
  onOpenIntro,
  userEmail,
}) => {
  const navItems: { id: NavTab; label: string; badge?: string; icon: React.ReactNode }[] = [
    { id: 'trilha', label: 'Caminho das Fases', badge: '1 → 10', icon: <Layers className="h-4 w-4" /> },
    { id: 'resumos', label: 'Resumos Completos', badge: 'Teoria', icon: <BookOpen className="h-4 w-4" /> },
    {
      id: 'erros',
      label: 'Revidar Erros',
      badge: wrongCount > 0 ? String(wrongCount) : undefined,
      icon: <Swords className="h-4 w-4" />,
    },
    { id: 'desempenho', label: 'Meu Desempenho', icon: <BarChart3 className="h-4 w-4" /> },
    { id: 'conta', label: 'Conta e Backup', icon: <UserIcon className="h-4 w-4" /> },
  ];

  return (
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-800/80 bg-[#0d111d] p-4 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div>
        {/* Brand Header */}
        <div className="mb-7 flex items-center gap-3 px-1 pt-1">
          <div className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-amber-400/50 bg-gradient-to-br from-indigo-600 via-violet-700 to-slate-900 shadow-lg shadow-violet-600/20">
            <ShieldCheck className="h-6 w-6 text-amber-400" />
          </div>
          <div>
            <div className="flex items-center gap-1 text-base font-black tracking-tight">
              <span className="text-white">QI</span>
              <span className="text-amber-400">APROVA</span>
            </div>
            <p className="text-[11px] leading-tight text-slate-400">
              Domine a banca. Vença o desafio. Conquiste sua vaga.
            </p>
          </div>
        </div>

        {/* Navigation Menu */}
        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30'
                    : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  {item.icon}
                  <span>{item.label}</span>
                </span>
                {item.badge && (
                  <span
                    className={`rounded-md px-1.5 py-0.5 text-[10px] font-bold ${
                      active ? 'bg-white/20 text-white' : 'text-slate-400'
                    }`}
                  >
                    {item.badge}
                  </span>
                )}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Controls */}
      <div className="mt-6 space-y-2.5 pt-4">
        <button
          onClick={() => onSelectTab('conta')}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/30 bg-[#141a2e] py-2.5 text-xs font-semibold text-slate-200 hover:border-indigo-400 hover:bg-[#1a223b] transition"
        >
          <LogIn className="h-3.5 w-3.5 text-amber-400" />
          <span className="truncate max-w-[160px]">{userEmail ? userEmail : 'Conta'}</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onOpenIntro}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#121624] py-2 text-[11px] font-semibold text-slate-300 hover:border-slate-700 hover:text-white transition"
          >
            <Play className="h-3 w-3 text-indigo-400" />
            <span>Intro</span>
          </button>
          <button
            onClick={onToggleSound}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#121624] py-2 text-[11px] font-semibold text-slate-300 hover:border-slate-700 hover:text-white transition"
          >
            {soundEnabled ? (
              <>
                <Volume2 className="h-3 w-3 text-emerald-400" />
                <span>Som On</span>
              </>
            ) : (
              <>
                <VolumeX className="h-3 w-3 text-slate-500" />
                <span>Som Off</span>
              </>
            )}
          </button>
        </div>
      </div>
    </aside>
  );
};
