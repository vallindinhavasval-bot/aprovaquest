import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import confetti from 'canvas-confetti';
import {
  Award,
  Zap,
  LogIn,
  UserPlus,
  Crown,
  Filter,
  FileText,
  Sigma,
  Calculator,
  Scale,
  Shield,
  Monitor,
  BookOpen,
  Flag,
  Lock,
  Unlock,
  ChevronRight,
  ChevronDown,
  ChevronUp,
  Trophy,
  Download,
  Upload,
  RotateCcw,
  Swords,
  CheckCircle2,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { ALL_QUESTIONS, BANCAS, DISCIPLINES, Question, Stage } from './data/curriculum';
import {
  auth,
  DEFAULT_USER_STATE,
  loadUserState,
  loginGoogle,
  logoutGoogle,
  saveUserState,
  UserState,
} from './services/storage';
import { soundFX } from './services/sound';
import { NavTab, Sidebar } from './components/Sidebar';
import { IntroModal, QuizModal, SummaryModal } from './components/Modals';

const DISCIPLINE_THEMES: Record<
  string,
  {
    cardActive: string;
    iconActive: string;
    iconIdle: string;
    stageBadgeActive: string;
    stageBorderActive: string;
    stageLabelText: string;
    btnGradient: string;
  }
> = {
  portugues: {
    cardActive:
      'border-violet-400/75 bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-[0_12px_32px_rgba(124,58,237,0.35)]',
    iconActive: 'bg-white/20 text-white shadow-inner',
    iconIdle: 'bg-violet-500/15 text-violet-400 border border-violet-500/30',
    stageBadgeActive:
      'bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)]',
    stageBorderActive:
      'border-violet-500/45 bg-[#111729] shadow-[0_10px_28px_rgba(0,0,0,0.45)]',
    stageLabelText: 'text-violet-400',
    btnGradient: 'from-violet-600 to-indigo-600 shadow-[0_6px_20px_rgba(124,58,237,0.35)]',
  },
  matematica: {
    cardActive:
      'border-pink-300/75 bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-[0_12px_32px_rgba(236,72,153,0.38)]',
    iconActive: 'bg-white/20 text-white shadow-inner',
    iconIdle: 'bg-pink-500/15 text-pink-400 border border-pink-500/30',
    stageBadgeActive:
      'bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-[0_6px_20px_rgba(236,72,153,0.4)]',
    stageBorderActive:
      'border-pink-500/45 bg-[#151224] shadow-[0_10px_28px_rgba(0,0,0,0.45)]',
    stageLabelText: 'text-pink-400',
    btnGradient: 'from-pink-500 to-rose-600 shadow-[0_6px_20px_rgba(236,72,153,0.35)]',
  },
  rlm: {
    cardActive:
      'border-emerald-400/75 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-[0_12px_32px_rgba(16,185,129,0.35)]',
    iconActive: 'bg-white/20 text-white shadow-inner',
    iconIdle: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    stageBadgeActive:
      'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-[0_6px_20px_rgba(16,185,129,0.4)]',
    stageBorderActive:
      'border-emerald-500/45 bg-[#0f1b1d] shadow-[0_10px_28px_rgba(0,0,0,0.45)]',
    stageLabelText: 'text-emerald-400',
    btnGradient: 'from-emerald-500 to-teal-600 shadow-[0_6px_20px_rgba(16,185,129,0.35)]',
  },
  constitucional: {
    cardActive:
      'border-amber-400/75 bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-[0_12px_32px_rgba(245,158,11,0.35)]',
    iconActive: 'bg-white/20 text-white shadow-inner',
    iconIdle: 'bg-orange-500/15 text-orange-400 border border-orange-500/30',
    stageBadgeActive:
      'bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-[0_6px_20px_rgba(245,158,11,0.4)]',
    stageBorderActive:
      'border-orange-500/45 bg-[#191512] shadow-[0_10px_28px_rgba(0,0,0,0.45)]',
    stageLabelText: 'text-orange-400',
    btnGradient: 'from-orange-500 to-amber-600 shadow-[0_6px_20px_rgba(245,158,11,0.35)]',
  },
  administrativo: {
    cardActive:
      'border-sky-400/75 bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-[0_12px_32px_rgba(14,165,233,0.35)]',
    iconActive: 'bg-white/20 text-white shadow-inner',
    iconIdle: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
    stageBadgeActive:
      'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-[0_6px_20px_rgba(14,165,233,0.4)]',
    stageBorderActive:
      'border-sky-500/45 bg-[#101827] shadow-[0_10px_28px_rgba(0,0,0,0.45)]',
    stageLabelText: 'text-sky-400',
    btnGradient: 'from-sky-500 to-blue-600 shadow-[0_6px_20px_rgba(14,165,233,0.35)]',
  },
  informatica: {
    cardActive:
      'border-yellow-300/75 bg-gradient-to-br from-yellow-500 to-amber-600 text-slate-950 shadow-[0_12px_32px_rgba(234,179,8,0.35)]',
    iconActive: 'bg-black/15 text-slate-950 shadow-inner',
    iconIdle: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
    stageBadgeActive:
      'bg-gradient-to-br from-yellow-500 to-amber-600 text-slate-950 shadow-[0_6px_20px_rgba(234,179,8,0.4)]',
    stageBorderActive:
      'border-yellow-500/45 bg-[#181711] shadow-[0_10px_28px_rgba(0,0,0,0.45)]',
    stageLabelText: 'text-yellow-400',
    btnGradient: 'from-yellow-500 to-amber-600 shadow-[0_6px_20px_rgba(234,179,8,0.35)] text-slate-950',
  },
};

export function App() {
  const [introEntered, setIntroEntered] = useState<boolean>(false);
  const [introProgress, setIntroProgress] = useState<number>(0);
  const [introFinished, setIntroFinished] = useState<boolean>(false);

  const [user, setUser] = useState<User | null>(null);
  const [localAccount, setLocalAccount] = useState<{ name: string; email: string } | null>(() => {
    try {
      const raw = localStorage.getItem('qi_aprova_local_account');
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  });
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');
  const [authName, setAuthName] = useState<string>('');
  const [authEmail, setAuthEmail] = useState<string>('');
  const [authPassword, setAuthPassword] = useState<string>('');

  const [state, setState] = useState<UserState>(DEFAULT_USER_STATE);
  const [activeTab, setActiveTab] = useState<NavTab>('trilha');
  const [selectedDisciplineId, setSelectedDisciplineId] = useState<string>('matematica');
  const [selectedBanca, setSelectedBanca] = useState<string>('ALL');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(soundFX.isEnabled());
  const [openLessonIds, setOpenLessonIds] = useState<Record<string, boolean>>({});

  const [summaryTarget, setSummaryTarget] = useState<{ stage: Stage; canPlay: boolean } | null>(null);
  const [quizTarget, setQuizTarget] = useState<{
    title: string;
    subtitle: string;
    topicLabel?: string;
    questions: Question[];
    stageToUnlock?: { disciplineId: string; stageNumber: number };
  } | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(false);

  useEffect(() => {
    if (introEntered) return;
    const interval = setInterval(() => {
      setIntroProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setIntroFinished(true);
          return 100;
        }
        const next = Math.min(100, prev + 5);
        if (next === 100) {
          clearInterval(interval);
          setIntroFinished(true);
        }
        return next;
      });
    }, 80);
    return () => clearInterval(interval);
  }, [introEntered]);

  useEffect(() => {
    loadUserState().then(setState);
    if (!auth) return;
    const unsub = onAuthStateChanged(auth, async (u) => {
      setUser(u);
      const synced = await loadUserState(u?.uid);
      setState(synced);
    });
    return () => unsub();
  }, []);

  const persistState = async (next: UserState) => {
    setState(next);
    await saveUserState(next, user?.uid);
  };

  const level = Math.floor(state.xp / 250) + 1;
  const xpInLevel = state.xp % 250;
  const xpPct = Math.min(100, Math.round((xpInLevel / 250) * 100));

  const filteredPool = useMemo(() => {
    return selectedBanca === 'ALL'
      ? ALL_QUESTIONS
      : ALL_QUESTIONS.filter((q) => q.board === selectedBanca);
  }, [selectedBanca]);

  const activeDiscipline = useMemo(
    () => DISCIPLINES.find((d) => d.id === selectedDisciplineId) || DISCIPLINES[0],
    [selectedDisciplineId]
  );

  const unlockedMax = state.unlockedStageByDiscipline[activeDiscipline.id] || 1;
  const activeTheme = DISCIPLINE_THEMES[activeDiscipline.id] || DISCIPLINE_THEMES.portugues;

  const renderDisciplineIcon = (iconName: string) => {
    switch (iconName) {
      case 'file-text':
        return <FileText className="h-4 w-4" />;
      case 'sigma':
        return <Sigma className="h-4 w-4" />;
      case 'calculator':
        return <Calculator className="h-4 w-4" />;
      case 'scale':
        return <Scale className="h-4 w-4" />;
      case 'shield':
        return <Shield className="h-4 w-4" />;
      default:
        return <Monitor className="h-4 w-4" />;
    }
  };

  const toggleLesson = (stageId: string) => {
    soundFX.playClick();
    setOpenLessonIds((prev) => ({ ...prev, [stageId]: !prev[stageId] }));
  };

  // Sempre monta 15 questões para a fase selecionada
  const handleStartStage = (stage: Stage) => {
    soundFX.playClick();
    const stagePool = ALL_QUESTIONS.filter(
      (q) => q.disciplineId === stage.disciplineId && q.stageNumber === stage.number
    );
    const bancaMatching =
      selectedBanca === 'ALL' ? stagePool : stagePool.filter((q) => q.board === selectedBanca);

    const ordered = [
      ...bancaMatching,
      ...stagePool.filter((q) => !bancaMatching.some((b) => b.id === q.id)),
    ];
    const chosenQuestions = ordered.slice(0, 15);

    setSummaryTarget(null);
    setQuizTarget({
      title: `Etapa ${stage.number} • ${stage.title}`,
      subtitle: `${activeDiscipline.name}`,
      topicLabel: stage.title,
      questions: chosenQuestions,
      stageToUnlock: { disciplineId: stage.disciplineId, stageNumber: stage.number },
    });
  };

  const handleRecordAnswer = (question: Question, isCorrect: boolean) => {
    setState((prev) => {
      const answered = prev.answeredQuestionIds.includes(question.id)
        ? prev.answeredQuestionIds
        : [...prev.answeredQuestionIds, question.id];
      const wrongs = isCorrect
        ? prev.wrongQuestionIds.filter((id) => id !== question.id)
        : prev.wrongQuestionIds.includes(question.id)
        ? prev.wrongQuestionIds
        : [...prev.wrongQuestionIds, question.id];

      const updated: UserState = {
        ...prev,
        answeredQuestionIds: answered,
        wrongQuestionIds: wrongs,
        correctCount: prev.correctCount + (isCorrect ? 1 : 0),
        totalAnswered: prev.totalAnswered + 1,
      };
      saveUserState(updated, user?.uid);
      return updated;
    });
  };

  const handleFinishSession = (earnedXp: number) => {
    setState((prev) => {
      const nextUnlocked = { ...prev.unlockedStageByDiscipline };
      const nextCompleted = [...prev.completedStages];

      if (quizTarget?.stageToUnlock) {
        const { disciplineId, stageNumber } = quizTarget.stageToUnlock;
        const stageKey = `${disciplineId}-${stageNumber}`;
        if (!nextCompleted.includes(stageKey)) {
          nextCompleted.push(stageKey);
        }
        const currentMax = nextUnlocked[disciplineId] || 1;
        if (stageNumber >= currentMax && stageNumber < 10) {
          nextUnlocked[disciplineId] = stageNumber + 1;
        }
      }

      const updated: UserState = {
        ...prev,
        xp: prev.xp + earnedXp,
        unlockedStageByDiscipline: nextUnlocked,
        completedStages: nextCompleted,
      };
      saveUserState(updated, user?.uid);
      return updated;
    });
    confetti({ particleCount: 75, spread: 65, origin: { y: 0.7 } });
  };

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim() || !authPassword.trim()) return;
    const acc = {
      name: authMode === 'register' && authName.trim() ? authName.trim() : authEmail.split('@')[0],
      email: authEmail.trim(),
    };
    localStorage.setItem('qi_aprova_local_account', JSON.stringify(acc));
    setLocalAccount(acc);
    setAuthPassword('');
  };

  const handleExportBackup = () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `qi-aprova-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = async () => {
      try {
        const parsed = JSON.parse(String(reader.result));
        await persistState({ ...DEFAULT_USER_STATE, ...parsed });
        alert('Backup restaurado com sucesso!');
      } catch {
        alert('Arquivo de backup inválido.');
      }
    };
    reader.readAsText(file);
  };

  // TELA DE INTRODUÇÃO
  if (!introEntered) {
    return (
      <div className="min-h-screen w-full bg-[#050811] bg-grid-intro text-white flex flex-col justify-between px-6 py-5 select-none">
        <div className="flex w-full justify-end">
          <button
            type="button"
            onClick={() => setIntroEntered(true)}
            className="inline-flex items-center gap-2 rounded-xl border border-white/15 bg-white/[0.03] px-4 py-2 text-[11px] font-semibold tracking-widest text-slate-200 hover:bg-white/[0.08] transition"
          >
            <span>ENTRAR AGORA</span>
            <span aria-hidden="true">▷|</span>
          </button>
        </div>

        <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center my-auto">
          <div className="mb-6">
            <svg
              viewBox="0 0 120 136"
              className="w-20 h-24 mx-auto"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M47 14L53 6L60 12L67 6L73 14H47Z" fill="#FBBF24" />
              <path
                d="M24 24L60 14L96 24V64C96 92 77 112 60 121C43 112 24 92 24 64V24Z"
                fill="#070D1D"
                stroke="#F59E0B"
                strokeWidth="4"
              />
              <circle cx="50" cy="67" r="15" stroke="#38BDF8" strokeWidth="5" />
              <line
                x1="56"
                y1="73"
                x2="65"
                y2="83"
                stroke="#F59E0B"
                strokeWidth="5"
                strokeLinecap="round"
              />
              <circle cx="76" cy="49" r="3.2" fill="#FBBF24" />
              <line
                x1="76"
                y1="58"
                x2="76"
                y2="81"
                stroke="#FFFFFF"
                strokeWidth="5"
                strokeLinecap="round"
              />
            </svg>
          </div>

          <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-500/40 bg-amber-950/30 px-4 py-1 text-[11px] font-semibold tracking-[0.14em] text-amber-300 uppercase">
            <span>♛</span>
            <span>SUA JORNADA RUMO À APROVAÇÃO</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-3">
            <span className="text-white">QI </span>
            <span className="bg-gradient-to-r from-amber-300 via-amber-200 to-sky-400 bg-clip-text text-transparent">
              APROVA
            </span>
          </h1>

          <p className="text-sm sm:text-base font-semibold text-slate-100 mb-2">
            Domine a banca. Vença o desafio. Conquiste sua vaga.
          </p>

          <p className="max-w-xl text-xs sm:text-sm text-slate-400 leading-relaxed mb-9">
            Avance etapa por etapa de cima para baixo, estude resumos completos
            e resolva questões comentadas das maiores bancas do país.
          </p>

          <div className="w-full max-w-md flex flex-col items-center">
            <div className="w-full flex items-center justify-between text-[10px] font-semibold tracking-[0.14em] uppercase mb-2">
              <span className="text-slate-400">ORGANIZANDO TRILHA DE APROVAÇÃO...</span>
              <span className="text-amber-400">{introProgress}%</span>
            </div>

            <div className="w-full h-1.5 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-100"
                style={{
                  width: `${introProgress}%`,
                  background: 'linear-gradient(90deg, #6366F1 0%, #EC4899 55%, #F59E0B 100%)',
                }}
              />
            </div>

            {introFinished && (
              <button
                type="button"
                onClick={() => setIntroEntered(true)}
                className="mt-5 inline-flex items-center justify-center rounded-xl bg-gradient-to-r from-amber-400 via-amber-300 to-sky-400 px-6 py-2.5 text-xs font-extrabold tracking-[0.12em] text-slate-950 hover:brightness-110 transition"
              >
                ENTRAR AGORA
              </button>
            )}
          </div>
        </div>

        <div className="h-2" />
      </div>
    );
  }

  const activeUserLabel = user?.email || localAccount?.email || null;

  return (
    <div className="flex min-h-screen flex-col bg-[#060913] text-slate-100 lg:flex-row">
      <Sidebar
        activeTab={activeTab}
        onSelectTab={(t) => {
          soundFX.playClick();
          setActiveTab(t);
        }}
        wrongCount={state.wrongQuestionIds.length}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(soundFX.toggle())}
        onOpenIntro={() => {
          soundFX.playClick();
          setIntroProgress(0);
          setIntroFinished(false);
          setIntroEntered(false);
        }}
        userEmail={activeUserLabel}
      />

      <div className="flex-1 overflow-y-auto">
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/75 bg-[#060913]/95 px-6 py-3.5 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#0e1424] px-3.5 py-1.5 text-xs font-bold text-white shadow-[0_4px_14px_rgba(0,0,0,0.4)]">
              <Award className="h-4 w-4 text-amber-400" />
              <span>Nível {level}</span>
            </div>

            <div className="w-44 sm:w-56">
              <div className="mb-1 flex items-center justify-between text-[11px] text-slate-400">
                <span>Progresso XP</span>
                <span className="font-semibold text-slate-300">{xpInLevel}/250</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800/90">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
                  style={{ width: `${xpPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-xl border border-amber-500/35 bg-amber-500/10 px-3.5 py-1.5 text-xs font-extrabold text-amber-400 shadow-[0_4px_16px_rgba(245,158,11,0.12)]">
              <Zap className="h-3.5 w-3.5" />
              <span>{state.xp} XP</span>
            </div>

            <button
              onClick={() => {
                soundFX.playClick();
                setActiveTab('conta');
              }}
              className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-1.5 text-xs font-bold text-white shadow-[0_6px_20px_rgba(124,58,237,0.4)] hover:opacity-95 transition"
            >
              <LogIn className="h-3.5 w-3.5" />
              <span>{activeUserLabel ? activeUserLabel : 'Conta'}</span>
            </button>
          </div>
        </header>

        {/* TAB 1: CAMINHO DAS FASES (SEM NÚMEROS DE BANCAS OU QUESTÕES) */}
        {activeTab === 'trilha' && (
          <main className="mx-auto max-w-6xl space-y-6 p-6">
            <section className="rounded-2xl border border-indigo-500/20 bg-[#0d1222] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.55)]">
              <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
                <div>
                  <div className="mb-1.5 flex items-center gap-1.5 text-[11px] font-extrabold uppercase tracking-wider text-amber-400">
                    <Crown className="h-3.5 w-3.5" />
                    <span>Trilha de Alta Performance</span>
                  </div>
                  <h1 className="text-2xl font-black tracking-tight text-white">
                    Escolha sua Disciplina e Banca
                  </h1>
                  <p className="mt-1 text-xs text-slate-400">
                    Questões atualizadas •{' '}
                    <span className="font-semibold text-emerald-400">
                      Disponíveis no filtro atual
                    </span>{' '}
                    • Sem repetição
                  </p>
                </div>

                <div className="flex items-center gap-3 rounded-xl border border-indigo-500/25 bg-[#070b14] px-3.5 py-2.5 shadow-[0_6px_20px_rgba(0,0,0,0.45)]">
                  <Filter className="h-4 w-4 text-amber-400 shrink-0" />
                  <div>
                    <label
                      htmlFor="banca-select"
                      className="block text-[10px] font-bold uppercase tracking-wider text-slate-400"
                    >
                      Banca Examinadora
                    </label>
                    <select
                      id="banca-select"
                      value={selectedBanca}
                      onChange={(e) => {
                        soundFX.playClick();
                        setSelectedBanca(e.target.value);
                      }}
                      className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                    >
                      <option value="ALL" className="bg-[#0d1222] text-white">
                        Bancas Selecionadas
                      </option>
                      {BANCAS.map((b) => (
                        <option key={b} value={b} className="bg-[#0d1222] text-white">
                          {b}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-6">
                {DISCIPLINES.map((disc) => {
                  const selected = disc.id === selectedDisciplineId;
                  const unlocked = state.unlockedStageByDiscipline[disc.id] || 1;
                  const dTheme = DISCIPLINE_THEMES[disc.id] || DISCIPLINE_THEMES.portugues;
                  return (
                    <button
                      key={disc.id}
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedDisciplineId(disc.id);
                      }}
                      className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition-all ${
                        selected
                          ? dTheme.cardActive
                          : 'border-slate-800/90 bg-[#080d1a] text-slate-300 shadow-[0_6px_18px_rgba(0,0,0,0.35)] hover:border-slate-700 hover:bg-[#11182c]'
                      }`}
                    >
                      <div className="mb-4 flex items-center justify-between">
                        <div
                          className={`flex h-9 w-9 items-center justify-center rounded-xl ${
                            selected ? dTheme.iconActive : dTheme.iconIdle
                          }`}
                        >
                          {renderDisciplineIcon(disc.iconName)}
                        </div>
                        <span
                          className={`rounded-full px-2 py-0.5 text-[10px] font-bold ${
                            selected ? 'bg-black/25 text-white' : 'bg-slate-800/90 text-slate-400'
                          }`}
                        >
                          {unlocked}/10
                        </span>
                      </div>

                      <div>
                        <h3 className="text-sm font-extrabold leading-snug">{disc.name}</h3>
                        <p
                          className={`mt-1 truncate text-[11px] ${
                            selected ? 'opacity-90' : 'text-slate-500'
                          }`}
                        >
                          {disc.shortDesc}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            <section className="rounded-2xl border border-indigo-500/20 bg-[#0d1222] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.55)]">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-800/75 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <div
                    className={`flex h-11 w-11 items-center justify-center rounded-xl ${activeTheme.iconIdle}`}
                  >
                    {renderDisciplineIcon(activeDiscipline.iconName)}
                  </div>
                  <div>
                    <h2 className="text-lg font-extrabold text-white">{activeDiscipline.name}</h2>
                    <p className="text-xs text-slate-400">
                      Comece pela Etapa 1 no topo e avance para baixo •{' '}
                      <span className="font-semibold text-slate-300">{unlockedMax}/10 liberadas</span>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    soundFX.playClick();
                    setActiveTab('resumos');
                  }}
                  className="flex items-center gap-2 self-start rounded-xl border border-indigo-500/30 bg-[#12192e] px-4 py-2.5 text-xs font-bold text-slate-200 shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:border-amber-400/50 hover:text-white transition sm:self-auto"
                >
                  <BookOpen className="h-4 w-4 text-amber-400" />
                  <span>Abrir Resumos Detalhados</span>
                </button>
              </div>

              <div className="my-6 flex items-center justify-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                <Flag className="h-3.5 w-3.5" />
                <span>Início da Jornada (Etapa 1)</span>
              </div>

              <div className="relative mx-auto max-w-4xl space-y-4">
                <div className="pointer-events-none absolute bottom-10 left-1/2 top-4 hidden w-0.5 -translate-x-1/2 bg-gradient-to-b from-violet-500 via-slate-700 to-amber-500/70 md:block" />

                {activeDiscipline.stages.map((stage) => {
                  const isUnlocked = stage.number <= unlockedMax;
                  const isCompleted = state.completedStages.includes(stage.id);
                  const isFinalStage = stage.number === 10;

                  return (
                    <div
                      key={stage.id}
                      className={`relative z-10 flex flex-col justify-between gap-4 rounded-2xl border p-5 transition-all md:flex-row md:items-center ${
                        isFinalStage
                          ? isUnlocked
                            ? 'border-amber-500/60 bg-gradient-to-r from-[#1a1829] to-[#141829] shadow-[0_10px_28px_rgba(0,0,0,0.45)]'
                            : 'border-slate-800/80 bg-[#090d19]'
                          : isUnlocked
                          ? activeTheme.stageBorderActive
                          : 'border-slate-800/70 bg-[#090d19]/90 opacity-85'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-black ${
                            isFinalStage
                              ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 shadow-[0_6px_20px_rgba(245,158,11,0.35)]'
                              : isUnlocked
                              ? activeTheme.stageBadgeActive
                              : 'bg-slate-800/80 text-slate-500'
                          }`}
                        >
                          {isFinalStage ? <Trophy className="h-6 w-6" /> : stage.number}
                        </div>

                        <div>
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className={`text-[10px] font-extrabold uppercase tracking-wider ${
                                isFinalStage ? 'text-amber-400' : activeTheme.stageLabelText
                              }`}
                            >
                              {isFinalStage
                                ? 'Etapa Final • Conquista da Vaga'
                                : `Etapa ${stage.number}`}
                            </span>
                            {isCompleted && (
                              <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[10px] font-bold text-emerald-400">
                                <CheckCircle2 className="h-3 w-3" /> Concluída
                              </span>
                            )}
                          </div>

                          <div className="mt-0.5 flex items-center gap-2">
                            {isUnlocked ? (
                              <Unlock className="h-4 w-4 text-emerald-400 shrink-0" />
                            ) : (
                              <Lock className="h-4 w-4 text-slate-500 shrink-0" />
                            )}
                            <h3 className="text-base font-extrabold text-white">{stage.title}</h3>
                          </div>

                          <p className="mt-1 text-xs text-slate-400">{stage.subtitle}</p>
                        </div>
                      </div>

                      <div className="flex flex-wrap items-center gap-2.5 self-end md:self-center shrink-0">
                        <button
                          onClick={() => {
                            soundFX.playClick();
                            setSummaryTarget({ stage, canPlay: isUnlocked });
                          }}
                          className="flex items-center gap-1.5 rounded-xl border border-slate-700/90 bg-[#131a2e] px-3.5 py-2 text-xs font-semibold text-slate-200 shadow-[0_4px_12px_rgba(0,0,0,0.35)] hover:border-slate-500 hover:text-white transition"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-slate-300" />
                          <span>Resumo</span>
                        </button>

                        {isUnlocked && (
                          <span className="rounded-xl border border-slate-800 bg-[#070b14] px-3 py-2 text-xs font-semibold text-slate-300">
                            {stage.difficulty}
                          </span>
                        )}

                        {isUnlocked ? (
                          <button
                            onClick={() => handleStartStage(stage)}
                            className={`flex items-center gap-1.5 rounded-xl bg-gradient-to-r ${activeTheme.btnGradient} px-4 py-2 text-xs font-bold text-white hover:opacity-95 transition`}
                          >
                            <span>Jogar</span>
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <span className="rounded-xl border border-slate-800 bg-[#101524] px-4 py-2 text-xs font-semibold text-slate-500">
                            Bloqueada
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="mt-8 flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <Trophy className="h-4 w-4" />
                <span>Meta Final: Aprovação Conquistada</span>
              </div>
            </section>
          </main>
        )}

        {/* TAB 2: RESUMOS DETALHADOS POR ASSUNTO */}
        {activeTab === 'resumos' && (
          <main className="mx-auto max-w-6xl space-y-5 p-6">
            <section className="rounded-2xl border border-indigo-500/25 bg-gradient-to-br from-[#0e1428] via-[#0c1122] to-[#090d1a] p-6 shadow-[0_14px_38px_rgba(0,0,0,0.6)]">
              <div className="inline-flex items-center gap-2 rounded-lg border border-indigo-400/30 bg-indigo-500/15 px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-indigo-300">
                <BookOpen className="h-3.5 w-3.5" />
                <span>MATERIAL TEÓRICO COMPLETO E DIDÁTICO</span>
              </div>

              <h2 className="mt-3 text-2xl font-black tracking-tight text-white">
                Resumos Detalhados por Assunto
              </h2>
              <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-slate-300">
                Clique em qualquer assunto abaixo para abrir a explicação completa, exemplo prático de prova, explicação simplificada e o bizu da banca.
              </p>

              <div className="mt-5 flex flex-wrap gap-2.5">
                {DISCIPLINES.map((disc) => {
                  const selected = disc.id === selectedDisciplineId;
                  const dTheme = DISCIPLINE_THEMES[disc.id] || DISCIPLINE_THEMES.portugues;
                  return (
                    <button
                      key={disc.id}
                      onClick={() => {
                        soundFX.playClick();
                        setSelectedDisciplineId(disc.id);
                      }}
                      className={`flex items-center gap-2 rounded-xl border px-4 py-2.5 text-xs font-bold transition-all ${
                        selected
                          ? dTheme.cardActive
                          : 'border-slate-800 bg-[#080d1a] text-slate-300 shadow-[0_4px_14px_rgba(0,0,0,0.35)] hover:border-slate-700 hover:text-white'
                      }`}
                    >
                      <span className={selected ? 'text-current' : 'text-slate-400'}>
                        {renderDisciplineIcon(disc.iconName)}
                      </span>
                      <span>{disc.name}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            <div className="space-y-3.5">
              {activeDiscipline.stages.map((st) => {
                const isOpen = !!openLessonIds[st.id];
                const sampleQ = ALL_QUESTIONS.find(
                  (q) => q.disciplineId === st.disciplineId && q.stageNumber === st.number
                );
                return (
                  <div
                    key={st.id}
                    className="rounded-2xl border border-slate-800/90 bg-[#0d1222] shadow-[0_8px_24px_rgba(0,0,0,0.45)] transition-all"
                  >
                    <button
                      onClick={() => toggleLesson(st.id)}
                      className="flex w-full items-center justify-between gap-4 p-5 text-left"
                    >
                      <div className="flex items-center gap-4">
                        <div
                          className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-black ${activeTheme.stageBadgeActive}`}
                        >
                          {st.number}
                        </div>
                        <div>
                          <div className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                            ETAPA {st.number} • CLIQUE PARA LER O RESUMO COMPLETO
                          </div>
                          <h3 className="mt-0.5 text-base font-extrabold text-white">{st.title}</h3>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 text-xs font-bold text-slate-300 shrink-0">
                        <span>{isOpen ? 'Fechar aula' : 'Abrir aula'}</span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4 text-amber-400" />
                        ) : (
                          <ChevronDown className="h-4 w-4 text-slate-400" />
                        )}
                      </div>
                    </button>

                    {isOpen && (
                      <div className="border-t border-slate-800/80 bg-[#090d19]/90 p-5 space-y-4 text-xs leading-relaxed text-slate-200 rounded-b-2xl">
                        <div className="rounded-xl border border-indigo-500/20 bg-[#0e1528] p-4">
                          <div className="mb-2 flex items-center gap-2 font-extrabold uppercase tracking-wider text-indigo-300 text-[11px]">
                            <BookOpen className="h-3.5 w-3.5" />
                            <span>Explicação Completa</span>
                          </div>
                          <ul className="space-y-2 text-slate-200">
                            {st.summaryContent.map((line, i) => (
                              <li key={i}>• {line}</li>
                            ))}
                          </ul>
                        </div>

                        <div className="grid gap-4 md:grid-cols-2">
                          <div className="rounded-xl border border-emerald-500/25 bg-emerald-500/5 p-4">
                            <div className="mb-1.5 flex items-center gap-2 font-extrabold uppercase tracking-wider text-emerald-400 text-[11px]">
                              <Sparkles className="h-3.5 w-3.5" />
                              <span>Explicação Simplificada</span>
                            </div>
                            <p className="text-slate-300">
                              {st.subtitle} Foque na regra central do enunciado e elimine alternativas que exageram ou invertem o conceito.
                            </p>
                          </div>

                          <div className="rounded-xl border border-amber-500/30 bg-amber-500/10 p-4">
                            <div className="mb-1.5 flex items-center gap-2 font-extrabold uppercase tracking-wider text-amber-400 text-[11px]">
                              <Lightbulb className="h-3.5 w-3.5" />
                              <span>Bizu da Banca</span>
                            </div>
                            <ul className="space-y-1.5 text-amber-100/90">
                              {st.examTips.map((tip, idx) => (
                                <li key={idx}>• {tip}</li>
                              ))}
                            </ul>
                          </div>
                        </div>

                        {sampleQ && (
                          <div className="rounded-xl border border-slate-800 bg-[#0d1222] p-4">
                            <div className="mb-1.5 text-[11px] font-extrabold uppercase tracking-wider text-violet-400">
                              Exemplo Prático de Prova
                            </div>
                            <p className="font-semibold text-white">{sampleQ.statement}</p>
                            <p className="mt-2 text-emerald-300">
                              <strong>Gabarito comentado:</strong> {sampleQ.explanation}
                            </p>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </main>
        )}

        {/* TAB 3: REVIDAR ERROS */}
        {activeTab === 'erros' && (
          <main className="mx-auto max-w-4xl p-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0d1222] p-8 text-center shadow-[0_14px_38px_rgba(0,0,0,0.55)]">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/15 text-rose-400 border border-rose-500/30">
                <Swords className="h-7 w-7" />
              </div>
              <h2 className="text-xl font-black text-white">Caderno de Revide de Erros</h2>
              <p className="mt-2 text-xs text-slate-400">
                Você possui <strong className="text-rose-400">{state.wrongQuestionIds.length}</strong>{' '}
                questões pendentes de revisão. Acerte-as no modo revide para limpar sua lista!
              </p>

              {state.wrongQuestionIds.length > 0 ? (
                <button
                  onClick={() => {
                    const wrongQs = ALL_QUESTIONS.filter((q) =>
                      state.wrongQuestionIds.includes(q.id)
                    );
                    setQuizTarget({
                      title: 'Operação Revide • Questões Erradas',
                      subtitle: 'Modo revisão ativa',
                      topicLabel: 'Revisão de Erros',
                      questions: wrongQs,
                    });
                  }}
                  className="mt-6 rounded-xl bg-gradient-to-r from-rose-600 to-violet-600 px-6 py-3 text-xs font-bold text-white shadow-[0_8px_24px_rgba(225,29,72,0.35)]"
                >
                  Revidar Questões Agora
                </button>
              ) : (
                <p className="mt-5 text-xs font-semibold text-emerald-400">
                  Nenhum erro pendente no momento. Continue avançando na trilha!
                </p>
              )}
            </div>
          </main>
        )}

        {/* TAB 4: MEU DESEMPENHO */}
        {activeTab === 'desempenho' && (
          <main className="mx-auto max-w-5xl space-y-6 p-6">
            <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
              <div className="rounded-2xl border border-slate-800 bg-[#0d1222] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                <p className="text-xs text-slate-400">XP Acumulado</p>
                <p className="mt-1 text-2xl font-black text-amber-400">{state.xp} XP</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#0d1222] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                <p className="text-xs text-slate-400">Questões Resolvidas</p>
                <p className="mt-1 text-2xl font-black text-white">{state.totalAnswered}</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#0d1222] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                <p className="text-xs text-slate-400">Taxa de Acerto</p>
                <p className="mt-1 text-2xl font-black text-emerald-400">
                  {state.totalAnswered > 0
                    ? Math.round((state.correctCount / state.totalAnswered) * 100)
                    : 0}
                  %
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#0d1222] p-5 shadow-[0_8px_24px_rgba(0,0,0,0.45)]">
                <p className="text-xs text-slate-400">Etapas Concluídas</p>
                <p className="mt-1 text-2xl font-black text-violet-400">
                  {state.completedStages.length}/60
                </p>
              </div>
            </div>
          </main>
        )}

        {/* TAB 5: CONTA E BACKUP (ENTRAR / CADASTRAR + GOOGLE + BACKUP) */}
        {activeTab === 'conta' && (
          <main className="mx-auto max-w-3xl space-y-6 p-6">
            <div className="rounded-2xl border border-slate-800 bg-[#0d1222] p-6 space-y-5 shadow-[0_14px_38px_rgba(0,0,0,0.55)]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-black text-white">Conta e Backup de Progresso</h2>
                  <p className="text-xs text-slate-400">
                    Entre ou cadastre sua conta para salvar e acompanhar seu progresso.
                  </p>
                </div>

                <div className="flex rounded-xl border border-slate-800 bg-[#070b14] p-1 text-xs font-bold">
                  <button
                    type="button"
                    onClick={() => setAuthMode('login')}
                    className={`rounded-lg px-3.5 py-1.5 transition ${
                      authMode === 'login'
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Entrar
                  </button>
                  <button
                    type="button"
                    onClick={() => setAuthMode('register')}
                    className={`rounded-lg px-3.5 py-1.5 transition ${
                      authMode === 'register'
                        ? 'bg-violet-600 text-white'
                        : 'text-slate-400 hover:text-white'
                    }`}
                  >
                    Cadastrar
                  </button>
                </div>
              </div>

              {activeUserLabel ? (
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 text-xs">
                  <div>
                    <p className="font-bold text-emerald-300">Sessão ativa</p>
                    <p className="text-slate-200">{activeUserLabel}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      localStorage.removeItem('qi_aprova_local_account');
                      setLocalAccount(null);
                      logoutGoogle();
                    }}
                    className="rounded-lg border border-slate-700 bg-[#0d1222] px-3 py-1.5 font-semibold text-slate-300 hover:text-white"
                  >
                    Sair
                  </button>
                </div>
              ) : (
                <form onSubmit={handleAuthSubmit} className="space-y-3">
                  {authMode === 'register' && (
                    <div>
                      <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                        Nome completo
                      </label>
                      <input
                        type="text"
                        required
                        value={authName}
                        onChange={(e) => setAuthName(e.target.value)}
                        placeholder="Seu nome"
                        className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                      />
                    </div>
                  )}

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                      E-mail
                    </label>
                    <input
                      type="email"
                      required
                      value={authEmail}
                      onChange={(e) => setAuthEmail(e.target.value)}
                      placeholder="seu@email.com"
                      className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="mb-1 block text-[11px] font-semibold text-slate-300">
                      Senha
                    </label>
                    <input
                      type="password"
                      required
                      value={authPassword}
                      onChange={(e) => setAuthPassword(e.target.value)}
                      placeholder="••••••••"
                      className="w-full rounded-xl border border-slate-800 bg-[#070b14] px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:border-violet-500 focus:outline-none"
                    />
                  </div>

                  <div className="flex flex-wrap gap-3 pt-1">
                    <button
                      type="submit"
                      className="flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-5 py-2.5 text-xs font-bold text-white shadow-[0_6px_18px_rgba(124,58,237,0.35)] hover:opacity-95"
                    >
                      {authMode === 'login' ? (
                        <>
                          <LogIn className="h-4 w-4" />
                          <span>Entrar</span>
                        </>
                      ) : (
                        <>
                          <UserPlus className="h-4 w-4" />
                          <span>Cadastrar Conta</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={loginGoogle}
                      className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#131a2e] px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-slate-500"
                    >
                      <LogIn className="h-4 w-4 text-amber-400" />
                      <span>Continuar com Google</span>
                    </button>
                  </div>
                </form>
              )}

              <div className="flex flex-wrap gap-3 border-t border-slate-800/80 pt-4">
                <button
                  onClick={handleExportBackup}
                  className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#131a2e] px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-slate-500"
                >
                  <Download className="h-4 w-4 text-emerald-400" />
                  <span>Exportar Backup (.json)</span>
                </button>

                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-[#131a2e] px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-slate-500">
                  <Upload className="h-4 w-4 text-amber-400" />
                  <span>Importar Backup</span>
                  <input type="file" accept=".json" onChange={handleImportBackup} className="hidden" />
                </label>

                <button
                  onClick={() => {
                    if (confirm('Deseja zerar todo o progresso local?')) {
                      persistState(DEFAULT_USER_STATE);
                    }
                  }}
                  className="flex items-center gap-2 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-2.5 text-xs font-bold text-rose-300 hover:bg-rose-500/20"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span>Zerar Progresso</span>
                </button>
              </div>
            </div>
          </main>
        )}
      </div>

      {summaryTarget && (
        <SummaryModal
          stage={summaryTarget.stage}
          disciplineName={activeDiscipline.name}
          canPlay={summaryTarget.canPlay}
          onClose={() => setSummaryTarget(null)}
          onPlayStage={() => handleStartStage(summaryTarget.stage)}
        />
      )}

      {quizTarget && (
        <QuizModal
          title={quizTarget.title}
          subtitle={quizTarget.subtitle}
          topicLabel={quizTarget.topicLabel}
          questions={quizTarget.questions}
          onClose={() => setQuizTarget(null)}
          onRecordAnswer={handleRecordAnswer}
          onFinishSession={handleFinishSession}
        />
      )}

      {showIntro && <IntroModal onClose={() => setShowIntro(false)} />}
    </div>
  );
}

export default App;
