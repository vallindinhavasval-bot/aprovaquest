import React, { useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import confetti from 'canvas-confetti';
import {
  Award,
  Zap,
  LogIn,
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
  Trophy,
  Download,
  Upload,
  RotateCcw,
  Swords,
  CheckCircle2,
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
    cardActive: 'border-violet-400/70 bg-gradient-to-br from-violet-600 to-indigo-700 text-white shadow-xl shadow-violet-600/25',
    iconActive: 'bg-white/20 text-white',
    iconIdle: 'bg-violet-500/15 text-violet-400 border border-violet-500/30',
    stageBadgeActive: 'bg-gradient-to-br from-violet-600 to-indigo-600 text-white shadow-lg shadow-violet-600/30',
    stageBorderActive: 'border-violet-500/45 bg-[#151a2c] shadow-lg shadow-black/20',
    stageLabelText: 'text-violet-400',
    btnGradient: 'from-violet-600 to-indigo-600 shadow-violet-600/25',
  },
  matematica: {
    cardActive: 'border-pink-400/70 bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-xl shadow-pink-600/25',
    iconActive: 'bg-white/20 text-white',
    iconIdle: 'bg-pink-500/15 text-pink-400 border border-pink-500/30',
    stageBadgeActive: 'bg-gradient-to-br from-pink-500 to-rose-600 text-white shadow-lg shadow-pink-600/30',
    stageBorderActive: 'border-pink-500/45 bg-[#191422] shadow-lg shadow-black/20',
    stageLabelText: 'text-pink-400',
    btnGradient: 'from-pink-500 to-rose-600 shadow-pink-600/25',
  },
  rlm: {
    cardActive: 'border-emerald-400/70 bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-xl shadow-emerald-600/25',
    iconActive: 'bg-white/20 text-white',
    iconIdle: 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30',
    stageBadgeActive: 'bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-lg shadow-emerald-600/30',
    stageBorderActive: 'border-emerald-500/45 bg-[#111c1c] shadow-lg shadow-black/20',
    stageLabelText: 'text-emerald-400',
    btnGradient: 'from-emerald-500 to-teal-600 shadow-emerald-600/25',
  },
  constitucional: {
    cardActive: 'border-amber-400/70 bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-xl shadow-orange-600/25',
    iconActive: 'bg-white/20 text-white',
    iconIdle: 'bg-orange-500/15 text-orange-400 border border-orange-500/30',
    stageBadgeActive: 'bg-gradient-to-br from-orange-500 to-amber-600 text-white shadow-lg shadow-orange-600/30',
    stageBorderActive: 'border-orange-500/45 bg-[#1c1712] shadow-lg shadow-black/20',
    stageLabelText: 'text-orange-400',
    btnGradient: 'from-orange-500 to-amber-600 shadow-orange-600/25',
  },
  administrativo: {
    cardActive: 'border-sky-400/70 bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-xl shadow-sky-600/25',
    iconActive: 'bg-white/20 text-white',
    iconIdle: 'bg-sky-500/15 text-sky-400 border border-sky-500/30',
    stageBadgeActive: 'bg-gradient-to-br from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-600/30',
    stageBorderActive: 'border-sky-500/45 bg-[#121926] shadow-lg shadow-black/20',
    stageLabelText: 'text-sky-400',
    btnGradient: 'from-sky-500 to-blue-600 shadow-sky-600/25',
  },
  informatica: {
    cardActive: 'border-yellow-300/70 bg-gradient-to-br from-yellow-500 to-amber-600 text-slate-950 shadow-xl shadow-yellow-500/25',
    iconActive: 'bg-black/15 text-slate-950',
    iconIdle: 'bg-yellow-500/15 text-yellow-400 border border-yellow-500/30',
    stageBadgeActive: 'bg-gradient-to-br from-yellow-500 to-amber-600 text-slate-950 shadow-lg shadow-yellow-500/30',
    stageBorderActive: 'border-yellow-500/45 bg-[#1b1911] shadow-lg shadow-black/20',
    stageLabelText: 'text-yellow-400',
    btnGradient: 'from-yellow-500 to-amber-600 shadow-yellow-500/25 text-slate-950',
  },
};


export function App() {
  const [user, setUser] = useState<User | null>(null);
  const [state, setState] = useState<UserState>(DEFAULT_USER_STATE);
  const [activeTab, setActiveTab] = useState<NavTab>('trilha');
  const [selectedDisciplineId, setSelectedDisciplineId] = useState<string>('portugues');
  const [selectedBanca, setSelectedBanca] = useState<string>('ALL');
  const [soundEnabled, setSoundEnabled] = useState<boolean>(soundFX.isEnabled());

  // Modals
  const [summaryTarget, setSummaryTarget] = useState<{ stage: Stage; canPlay: boolean } | null>(null);
  const [quizTarget, setQuizTarget] = useState<{
    title: string;
    subtitle: string;
    questions: Question[];
    stageToUnlock?: { disciplineId: string; stageNumber: number };
  } | null>(null);
  const [showIntro, setShowIntro] = useState<boolean>(false);
  const [selectedSummaryTopic, setSelectedSummaryTopic] = useState<Record<string, number>>({});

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

  // Nível & XP (Nível 1: 0/250 XP)
  const level = Math.floor(state.xp / 250) + 1;
  const xpInLevel = state.xp % 250;
  const xpPct = Math.min(100, Math.round((xpInLevel / 250) * 100));

  // Filtro de questões por banca (1.320 total; 120 por banca)
  const filteredPool = useMemo(() => {
    const base =
      selectedBanca === 'ALL'
        ? ALL_QUESTIONS
        : ALL_QUESTIONS.filter((q) => q.board === selectedBanca);
    return base;
  }, [selectedBanca]);

  const availableWithoutRepeat = useMemo(() => {
    const answeredSet = new Set(state.answeredQuestionIds);
    return filteredPool.filter((q) => !answeredSet.has(q.id));
  }, [filteredPool, state.answeredQuestionIds]);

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

  const handleStartStage = (stage: Stage) => {
    soundFX.playClick();
    // Pega questões da disciplina + etapa + banca selecionada (priorizando não repetidas)
    let pool = filteredPool.filter(
      (q) => q.disciplineId === stage.disciplineId && q.stageNumber === stage.number
    );
    if (pool.length === 0) {
      pool = ALL_QUESTIONS.filter(
        (q) => q.disciplineId === stage.disciplineId && q.stageNumber === stage.number
      );
    }
    const nonRepeated = pool.filter((q) => !state.answeredQuestionIds.includes(q.id));
    const chosenQuestions = (nonRepeated.length > 0 ? nonRepeated : pool).slice(0, 5);

    setSummaryTarget(null);
    setQuizTarget({
      title: `Etapa ${stage.number} • ${stage.title}`,
      subtitle: `${activeDiscipline.name} • ${selectedBanca === 'ALL' ? 'Todas as 11 Bancas' : selectedBanca}`,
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

  return (
    <div className="flex min-h-screen flex-col bg-[#0b0e17] text-slate-100 lg:flex-row">
      {/* Left Sidebar */}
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
          setShowIntro(true);
        }}
        userEmail={user?.email}
      />

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto">
        {/* Top Bar (Nível 1 | Progresso XP 0/250 | 0 XP | Conta) */}
        <header className="sticky top-0 z-20 flex flex-wrap items-center justify-between gap-4 border-b border-slate-800/70 bg-[#0b0e17]/95 px-6 py-3.5 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl border border-slate-800 bg-[#121624] px-3 py-1.5 text-xs font-bold text-white">
              <Award className="h-4 w-4 text-amber-400" />
              <span>Nível {level}</span>
            </div>

            <div className="w-44 sm:w-56">
              <div className="mb-1 flex items-center justify-between text-[11px] text-slate-400">
                <span>Progresso XP</span>
                <span className="font-semibold text-slate-300">{xpInLevel}/250</span>
              </div>
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-slate-800">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-violet-500 to-indigo-500 transition-all duration-300"
                  style={{ width: `${xpPct}%` }}
                />
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="flex items-center gap-1.5 rounded-xl border border-amber-500/30 bg-amber-500/10 px-3.5 py-1.5 text-xs font-extrabold text-amber-400">
              <Zap className="h-3.5 w-3.5" />
              <span>{state.xp} XP</span>
            </div>

            {user ? (
              <button
                onClick={logoutGoogle}
                className="flex items-center gap-2 rounded-xl bg-violet-600 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-violet-500 transition"
              >
                <span className="max-w-[110px] truncate">{user.displayName || 'Conectado'}</span>
              </button>
            ) : (
              <button
                onClick={loginGoogle}
                className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-1.5 text-xs font-bold text-white shadow-md shadow-violet-600/25 hover:opacity-95 transition"
              >
                <LogIn className="h-3.5 w-3.5" />
                <span>Conta</span>
              </button>
            )}
          </div>
        </header>

        {/* TAB 1: CAMINHO DAS FASES (TRILHA PRINCIPAL) */}
        {activeTab === 'trilha' && (
          <main className="mx-auto max-w-6xl space-y-6 p-6">
            {/* Top Card: Escolha sua Disciplina e Banca */}
            <section className="rounded-2xl border border-slate-800/80 bg-[#121624] p-6">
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
                    {filteredPool.length} questões atualizadas (120 por banca) •{' '}
                    <span className="font-semibold text-emerald-400">
                      {availableWithoutRepeat.length} disponíveis no filtro atual
                    </span>{' '}
                    • Sem repetição
                  </p>
                </div>

                {/* Dropdown Banca Examinadora */}
                <div className="flex items-center gap-3 rounded-xl border border-slate-800 bg-[#0b0e17] px-3.5 py-2.5">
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
                      <option value="ALL" className="bg-[#121624] text-white">
                        Todas as 11 Bancas
                      </option>
                      {BANCAS.map((b) => (
                        <option key={b} value={b} className="bg-[#121624] text-white">
                          {b} (120 questões)
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
              </div>

              {/* 6 Discipline Selector Cards */}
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
                          : 'border-slate-800/90 bg-[#0b0e17]/80 text-slate-300 hover:border-slate-700 hover:bg-[#161b2c]'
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
                            selected
                              ? 'bg-black/25 text-white'
                              : 'bg-slate-800/90 text-slate-400'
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

            {/* Bottom Section: Trilha Vertical da Disciplina Selecionada */}
            <section className="rounded-2xl border border-slate-800/80 bg-[#121624] p-6">
              <div className="flex flex-col justify-between gap-4 border-b border-slate-800/70 pb-5 sm:flex-row sm:items-center">
                <div className="flex items-center gap-3.5">
                  <div className={`flex h-11 w-11 items-center justify-center rounded-xl ${activeTheme.iconIdle}`}>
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
                  className="flex items-center gap-2 self-start rounded-xl border border-slate-700 bg-[#181e30] px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-amber-400/50 hover:text-white transition sm:self-auto"
                >
                  <BookOpen className="h-4 w-4 text-amber-400" />
                  <span>Abrir Resumos Detalhados</span>
                </button>
              </div>

              {/* Início da Jornada (Etapa 1) */}
              <div className="my-6 flex items-center justify-center gap-2 text-[11px] font-extrabold uppercase tracking-wider text-emerald-400">
                <Flag className="h-3.5 w-3.5" />
                <span>Início da Jornada (Etapa 1)</span>
              </div>

              {/* Vertical Connector Trail */}
              <div className="relative mx-auto max-w-4xl space-y-4">
                {/* Vertical Spine Line */}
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
                            ? 'border-amber-500/60 bg-gradient-to-r from-[#1a1829] to-[#141829]'
                            : 'border-slate-800/80 bg-[#0e121e]'
                          : isUnlocked
                          ? activeTheme.stageBorderActive
                          : 'border-slate-800/70 bg-[#0e121e]/90 opacity-85'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        {/* Number / Trophy Badge */}
                        <div
                          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl text-base font-black ${
                            isFinalStage
                              ? 'bg-gradient-to-br from-amber-500 to-orange-600 text-slate-950 shadow-lg shadow-amber-500/20'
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

                      {/* Right Actions: Resumo | Dificuldade | Jogar / Bloqueada */}
                      <div className="flex flex-wrap items-center gap-2.5 self-end md:self-center shrink-0">
                        <button
                          onClick={() => {
                            soundFX.playClick();
                            setSummaryTarget({ stage, canPlay: isUnlocked });
                          }}
                          className="flex items-center gap-1.5 rounded-xl border border-slate-700/90 bg-[#181e30] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:border-slate-500 hover:text-white transition"
                        >
                          <BookOpen className="h-3.5 w-3.5 text-slate-300" />
                          <span>Resumo</span>
                        </button>

                        {isUnlocked && (
                          <span className="rounded-xl border border-slate-800 bg-[#0b0e17] px-3 py-2 text-xs font-semibold text-slate-300">
                            {stage.difficulty}
                          </span>
                        )}

                        {isUnlocked ? (
                          <button
                            onClick={() => handleStartStage(stage)}
                            className="flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-violet-600 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-md shadow-violet-600/25 hover:opacity-95 transition"
                          >
                            <span>Jogar</span>
                            <ChevronRight className="h-3.5 w-3.5" />
                          </button>
                        ) : (
                          <span className="rounded-xl border border-slate-800 bg-[#141826] px-4 py-2 text-xs font-semibold text-slate-500">
                            Bloqueada
                          </span>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Meta Final Footer */}
              <div className="mt-8 flex items-center justify-center gap-2 text-xs font-extrabold uppercase tracking-wider text-amber-400">
                <Trophy className="h-4 w-4" />
                <span>Meta Final: Aprovação Conquistada</span>
              </div>
            </section>
          </main>
        )}

        {/* TAB 2: RESUMOS COMPLETOS */}
        {activeTab === 'resumos' && (
          <main className="mx-auto max-w-6xl space-y-6 p-6">
            <div className="rounded-2xl border border-slate-800 bg-[#121624] p-6">
              <h2 className="text-xl font-black text-white">
                Resumos Completos • {activeDiscipline.name}
              </h2>
              <p className="mt-1 text-xs text-slate-400">
                Selecione uma disciplina abaixo para consultar todas as 10 fichas teóricas e dicas de banca.
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {DISCIPLINES.map((d) => (
                  <button
                    key={d.id}
                    onClick={() => setSelectedDisciplineId(d.id)}
                    className={`rounded-xl px-3.5 py-2 text-xs font-bold transition ${
                      d.id === selectedDisciplineId
                        ? 'bg-violet-600 text-white'
                        : 'border border-slate-800 bg-[#0b0e17] text-slate-300 hover:bg-slate-800'
                    }`}
                  >
                    {d.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {activeDiscipline.stages.map((st) => {
                const activeIdx = selectedSummaryTopic[st.id] ?? 0;
                const activeDetail = st.detailedTopics?.[activeIdx] || st.detailedTopics?.[0];
                return (
                  <div
                    key={st.id}
                    className="rounded-2xl border border-slate-800 bg-[#121624] p-5 flex flex-col justify-between"
                  >
                    <div>
                      <span className="text-[11px] font-bold uppercase text-violet-400">
                        Etapa {st.number} • {st.difficulty}
                      </span>
                      <h3 className="mt-1 text-base font-extrabold text-white">{st.title}</h3>
                      <p className="mt-1 text-[11px] text-slate-400">
                        Clique em um assunto abaixo para expandir a explicação completa:
                      </p>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {(st.detailedTopics || []).map((tItem, tIdx) => (
                          <button
                            key={tIdx}
                            type="button"
                            onClick={() => {
                              soundFX.playClick();
                              setSelectedSummaryTopic((prev) => ({ ...prev, [st.id]: tIdx }));
                            }}
                            className={`rounded-lg border px-2.5 py-1.5 text-[11px] font-bold transition ${
                              tIdx === activeIdx
                                ? 'border-violet-400 bg-violet-600/25 text-white'
                                : 'border-slate-800 bg-[#0b0e17] text-slate-300 hover:border-slate-700'
                            }`}
                          >
                            {tItem.topic}
                          </button>
                        ))}
                      </div>

                      {activeDetail && (
                        <div className="mt-3.5 space-y-2 rounded-xl border border-violet-500/25 bg-[#0b0e17] p-3.5 text-xs">
                          <div className="font-extrabold text-violet-300">{activeDetail.topic}</div>
                          <p className="leading-relaxed text-slate-200">{activeDetail.summary}</p>
                          <p className="rounded-lg bg-sky-500/10 p-2 text-[11px] text-sky-200">
                            <strong>Regra/Fórmula:</strong> {activeDetail.formulaOrRule}
                          </p>
                          <p className="rounded-lg bg-emerald-500/10 p-2 text-[11px] text-emerald-200">
                            <strong>Exemplo de Prova:</strong> {activeDetail.example}
                          </p>
                          <p className="rounded-lg bg-rose-500/10 p-2 text-[11px] text-rose-200">
                            <strong>Pegadinha:</strong> {activeDetail.trap}
                          </p>
                        </div>
                      )}
                    </div>
                    <div className="mt-4 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-[11px] text-amber-200">
                      <strong>Dica de Banca:</strong> {st.examTips[0]}
                    </div>
                  </div>
                );
              })}
            </div>
          </main>
        )}

        {/* TAB 3: REVIDAR ERROS */}
        {activeTab === 'erros' && (
          <main className="mx-auto max-w-4xl p-6">
            <div className="rounded-2xl border border-slate-800 bg-[#121624] p-8 text-center">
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
                      subtitle: `${wrongQs.length} questões para dominar`,
                      questions: wrongQs,
                    });
                  }}
                  className="mt-6 rounded-xl bg-gradient-to-r from-rose-600 to-violet-600 px-6 py-3 text-xs font-bold text-white shadow-lg"
                >
                  Revidar {state.wrongQuestionIds.length} Questões Agora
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
              <div className="rounded-2xl border border-slate-800 bg-[#121624] p-5">
                <p className="text-xs text-slate-400">XP Acumulado</p>
                <p className="mt-1 text-2xl font-black text-amber-400">{state.xp} XP</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#121624] p-5">
                <p className="text-xs text-slate-400">Questões Resolvidas</p>
                <p className="mt-1 text-2xl font-black text-white">{state.totalAnswered}</p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#121624] p-5">
                <p className="text-xs text-slate-400">Taxa de Acerto</p>
                <p className="mt-1 text-2xl font-black text-emerald-400">
                  {state.totalAnswered > 0
                    ? Math.round((state.correctCount / state.totalAnswered) * 100)
                    : 0}
                  %
                </p>
              </div>
              <div className="rounded-2xl border border-slate-800 bg-[#121624] p-5">
                <p className="text-xs text-slate-400">Etapas Concluídas</p>
                <p className="mt-1 text-2xl font-black text-violet-400">
                  {state.completedStages.length}/60
                </p>
              </div>
            </div>
          </main>
        )}

        {/* TAB 5: CONTA E BACKUP */}
        {activeTab === 'conta' && (
          <main className="mx-auto max-w-3xl space-y-6 p-6">
            <div className="rounded-2xl border border-slate-800 bg-[#121624] p-6 space-y-4">
              <h2 className="text-lg font-black text-white">Conta e Backup de Progresso</h2>
              <p className="text-xs text-slate-400">
                Seu avanço é salvo automaticamente no navegador e sincronizado na nuvem ao conectar sua conta Google. Você também pode exportar ou restaurar um arquivo JSON de backup.
              </p>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={loginGoogle}
                  className="flex items-center gap-2 rounded-xl bg-violet-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-violet-500"
                >
                  <LogIn className="h-4 w-4" />
                  <span>{user ? `Conectado: ${user.email}` : 'Conectar Conta Google'}</span>
                </button>

                <button
                  onClick={handleExportBackup}
                  className="flex items-center gap-2 rounded-xl border border-slate-700 bg-[#181e30] px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-slate-500"
                >
                  <Download className="h-4 w-4 text-emerald-400" />
                  <span>Exportar Backup (.json)</span>
                </button>

                <label className="flex cursor-pointer items-center gap-2 rounded-xl border border-slate-700 bg-[#181e30] px-4 py-2.5 text-xs font-bold text-slate-200 hover:border-slate-500">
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

      {/* Modals */}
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
