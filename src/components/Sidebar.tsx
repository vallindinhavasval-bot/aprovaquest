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

export const QiShieldLogo: React.FC = () => (
  <svg
    viewBox="0 0 64 72"
    className="h-11 w-10 shrink-0 drop-shadow-[0_4px_12px_rgba(37,99,235,0.45)]"
    aria-label="Escudo QI APROVA"
  >
    <defs>
      <linearGradient id="qiShieldOuter" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stopColor="#3b82f6" />
        <stop offset="55%" stopColor="#1d4ed8" />
        <stop offset="100%" stopColor="#1e1b4b" />
      </linearGradient>
      <linearGradient id="qiGoldBorder" x1="0" y1="0" x2="0" y2="1">
        <stop offset="0%" stopColor="#fde047" />
        <stop offset="50%" stopColor="#f59e0b" />
        <stop offset="100%" stopColor="#b45309" />
      </linearGradient>
    </defs>
    <path
      d="M32 3 L59 13 V33 C59 50 46 62 32 69 C18 62 5 50 5 33 V13 Z"
      fill="url(#qiShieldOuter)"
      stroke="url(#qiGoldBorder)"
      strokeWidth="3.5"
      strokeLinejoin="round"
    />
    <path
      d="M32 8 L54 16.2 V32.5 C54 46.8 43.3 57.3 32 63.2 C20.7 57.3 10 46.8 10 32.5 V16.2 Z"
      fill="none"
      stroke="rgba(147,197,253,0.35)"
      strokeWidth="1.2"
    />
    <text
      x="31"
      y="43"
      textAnchor="middle"
      fill="#ffffff"
      fontSize="24"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
      letterSpacing="-1"
    >
      Q
    </text>
    <text
      x="43"
      y="46"
      textAnchor="middle"
      fill="#facc15"
      fontSize="16"
      fontWeight="900"
      fontFamily="system-ui, -apple-system, sans-serif"
    >
      i
    </text>
  </svg>
);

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
    <aside className="flex w-full shrink-0 flex-col justify-between border-b border-slate-800/80 bg-[#070b14] p-4 lg:min-h-screen lg:w-64 lg:border-b-0 lg:border-r">
      <div>
        <div className="mb-7 flex items-center gap-3 px-1 pt-1">
          <QiShieldLogo />
          <div>
            <div className="flex items-center gap-1 text-lg font-black tracking-tight">
              <span className="text-white">QI</span>
              <span className="text-amber-400">APROVA</span>
            </div>
            <p className="text-[11px] leading-snug text-slate-300/90">
              Domine a banca. Vença o desafio. Conquiste sua vaga.
            </p>
          </div>
        </div>

        <nav className="space-y-1.5">
          {navItems.map((item) => {
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onSelectTab(item.id)}
                className={`flex w-full items-center justify-between rounded-xl px-3.5 py-3 text-left text-xs font-semibold transition-all ${
                  active
                    ? 'bg-gradient-to-r from-violet-600 to-indigo-600 text-white shadow-[0_8px_24px_rgba(124,58,237,0.38)]'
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

      <div className="mt-6 space-y-2.5 pt-4">
        <button
          onClick={() => onSelectTab('conta')}
          className="flex w-full items-center justify-center gap-2 rounded-xl border border-indigo-500/35 bg-[#0f172a] py-2.5 text-xs font-semibold text-slate-200 shadow-[0_4px_16px_rgba(15,23,42,0.8)] hover:border-indigo-400 hover:bg-[#16203a] transition"
        >
          <LogIn className="h-3.5 w-3.5 text-amber-400" />
          <span className="truncate max-w-[160px]">{userEmail ? userEmail : 'Conta'}</span>
        </button>

        <div className="grid grid-cols-2 gap-2">
          <button
            onClick={onOpenIntro}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b101d] py-2 text-[11px] font-semibold text-slate-300 hover:border-slate-700 hover:text-white transition"
          >
            <Play className="h-3 w-3 text-indigo-400" />
            <span>Intro</span>
          </button>
          <button
            onClick={onToggleSound}
            className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-800 bg-[#0b101d] py-2 text-[11px] font-semibold text-slate-300 hover:border-slate-700 hover:text-white transition"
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
